import { pricing, quotePrice } from "@/config/pricing";
import { site } from "@/config/site";
import { isInquiryEmailConfigured, sendInquiryEmail } from "@/lib/email";
import { parseInquiry } from "@/lib/inquiry";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 30;
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function allowRequest(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

function fulfillmentLabel(fulfillment: "pickup" | "delivery"): string {
  return fulfillment === "delivery"
    ? `Local delivery within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}`
    : "Santa Rosa Curbside Pickup";
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 20_000) {
    return Response.json(
      { ok: false, message: "Request is too large." },
      { status: 413 },
    );
  }

  if (!allowRequest(clientKey(request))) {
    return Response.json(
      { ok: false, message: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Send the quote request as JSON." },
      { status: 400 },
    );
  }

  const parsed = parseInquiry(raw);
  if (!parsed.ok) {
    return Response.json(
      { ok: false, message: parsed.message, errors: parsed.errors },
      { status: 400 },
    );
  }

  const inquiry = parsed.data;
  const id = `SLG-${Date.now().toString(36).toUpperCase()}`;
  const estimatedPrice = quotePrice(inquiry.packageId, inquiry.fulfillment);
  const summary = {
    eventDate: inquiry.eventDate,
    eventTown: inquiry.eventTown,
    packageName: pricing.packages[inquiry.packageId].name,
    fulfillmentLabel: fulfillmentLabel(inquiry.fulfillment),
    eventType: inquiry.eventType,
    estimatedPrice,
    damageDeposit: pricing.damageDeposit,
    name: inquiry.name,
    email: inquiry.email,
  };
  const submittedAt = new Date().toISOString();

  if (isInquiryEmailConfigured()) {
    try {
      await sendInquiryEmail({ id, inquiry, summary, submittedAt });
    } catch (error) {
      console.error("Inquiry email failed", {
        id,
        error: error instanceof Error ? error.message : "unknown",
      });
      return Response.json(
        {
          ok: false,
          message: `We could not deliver that request. Please try again or email ${site.email}.`,
        },
        { status: 502 },
      );
    }
  } else {
    await sendInquiryEmail({ id, inquiry, summary, submittedAt });
  }

  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, inquiry, summary }),
      });
    } catch {
      console.error("Inquiry webhook failed", { id });
    }
  } else if (!isInquiryEmailConfigured()) {
    console.info("Inquiry received", {
      id,
      eventDate: inquiry.eventDate,
      packageId: inquiry.packageId,
      fulfillment: inquiry.fulfillment,
    });
  }

  return Response.json({
    ok: true,
    message: "Request received. We will reply by email with availability.",
    confirmation: { id, summary },
  });
}
