import {
  deliveryAllowed,
  isPackageId,
  type FulfillmentId,
  type PackageId,
} from "@/config/pricing";
import { isIsoDate, isWeekendRentalDate, sonomaToday } from "@/lib/dates";

export const eventTypes = [
  "Wedding",
  "Winery Event",
  "Birthday/Backyard",
  "Corporate",
  "Other",
] as const;

export type EventType = (typeof eventTypes)[number];

export type InquiryInput = {
  eventDate: string;
  eventTown: string;
  packageId: string;
  fulfillment: string;
  eventType: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  company?: string;
};

export type InquiryRecord = {
  eventDate: string;
  eventTown: string;
  packageId: PackageId;
  fulfillment: FulfillmentId;
  eventType: EventType;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[\d\s().-]{7,20}$/;

function stripControls(value: string, allowNewlines: boolean): string {
  if (allowNewlines) {
    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  }
  return value.replace(/[\u0000-\u001F\u007F]/g, " ");
}

function trim(value: unknown, max: number, allowNewlines = false): string {
  if (typeof value !== "string") return "";
  return stripControls(value, allowNewlines).trim().slice(0, max);
}

export function parseInquiry(raw: unknown): {
  ok: true;
  data: InquiryRecord;
} | {
  ok: false;
  errors: FieldErrors;
  message: string;
} {
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: {}, message: "Send the quote request as JSON." };
  }

  const body = raw as Record<string, unknown>;
  const honeypot = trim(body.company, 80);
  if (honeypot) {
    return { ok: false, errors: {}, message: "Unable to accept this request." };
  }

  const eventDate = trim(body.eventDate, 10);
  const eventTown = trim(body.eventTown, 80);
  const packageId = trim(body.packageId, 20);
  const fulfillment = trim(body.fulfillment, 20);
  const eventType = trim(body.eventType, 40);
  const name = trim(body.name, 80);
  const email = trim(body.email, 120).toLowerCase();
  const phone = trim(body.phone, 20);
  const notes = trim(body.notes, 2000, true);

  const errors: FieldErrors = {};

  if (!eventDate) {
    errors.eventDate = "Choose a Friday, Saturday, or Sunday.";
  } else if (!isIsoDate(eventDate)) {
    errors.eventDate = "Choose a valid event date.";
  } else if (eventDate < sonomaToday()) {
    errors.eventDate = "Choose today or a future weekend date.";
  } else if (!isWeekendRentalDate(eventDate)) {
    errors.eventDate = "Choose a Friday, Saturday, or Sunday. Weekend rentals run Friday through Sunday.";
  }

  if (eventTown.length < 2) {
    errors.eventTown = "Enter the event town or ZIP.";
  }

  if (!isPackageId(packageId)) {
    errors.packageId = "Choose a package.";
  }

  if (fulfillment !== "pickup" && fulfillment !== "delivery") {
    errors.fulfillment = "Choose pickup or delivery.";
  } else if (
    isPackageId(packageId) &&
    fulfillment === "delivery" &&
    !deliveryAllowed(packageId)
  ) {
    errors.fulfillment =
      "Single games are Santa Rosa curbside pickup only. Delivery is not offered.";
  }

  if (!eventTypes.includes(eventType as EventType)) {
    errors.eventType = "Choose an event type.";
  }

  if (name.length < 2) {
    errors.name = "Enter your name.";
  }

  if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email.";
  }

  if (phone && !phonePattern.test(phone)) {
    errors.phone = "Enter a valid phone number, or leave it blank.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
      message: "Please fix the highlighted fields.",
    };
  }

  return {
    ok: true,
    data: {
      eventDate,
      eventTown,
      packageId: packageId as PackageId,
      fulfillment: fulfillment as FulfillmentId,
      eventType: eventType as EventType,
      name,
      email,
      phone,
      notes,
    },
  };
}
