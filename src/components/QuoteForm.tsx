"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import styles from "./Quote.module.css";
import { useSearchParams } from "next/navigation";
import { RentalCost } from "./RentalCost";
import { EventCalendar } from "./EventCalendar";
import { ChoiceField } from "./ChoiceField";
import { towns } from "@/config/towns";
import {
  dueAtBooking,
  deliveryAllowed,
  formatUsd,
  packageIds,
  pricing,
  quotePrice,
  type FulfillmentId,
  type PackageId,
} from "@/config/pricing";
import { site } from "@/config/site";
import { eventTypes } from "@/lib/inquiry";

const packages = packageIds.map((id) => ({ value: id, label: pricing.packages[id].name }));
const events = eventTypes.map((value) => ({
  value,
  label: value === "Birthday/Backyard" ? "Birthday" : value,
}));

type Confirmation = {
  id: string;
  summary: {
    eventDate: string;
    eventTown: string;
    packageName: string;
    fulfillmentLabel: string;
    eventType: string;
    estimatedPrice: number | null;
    damageDeposit: number;
    name: string;
    email: string;
  };
};

export function QuoteForm({ games }: { games: { id: string; name: string }[] }) {
  const gameOptions = [
    ...games.map((game) => ({ value: game.name, label: game.name })),
    { value: "", label: "Not sure yet" },
  ];
  const params = useSearchParams();
  const town = towns.find((town) => town.name === params.get("town"));
  const game = games.find((game) => game.id === params.get("game"));
  const [gameName, setGameName] = useState<string>(game?.name ?? "");
  const [eventType, setEventType] = useState<(typeof eventTypes)[number]>(
    town?.slug.includes("wedding") ? "Wedding" : "Birthday/Backyard",
  );
  const [packageId, setPackageId] = useState<PackageId>(
    packageIds.find((id) => id === params.get("packageId")) ?? "bundle",
  );
  const [fulfillment, setFulfillment] = useState<FulfillmentId>(
    deliveryAllowed(packageId) && params.get("fulfillment") === "delivery" ? "delivery" : "pickup",
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const deliveryEnabled = deliveryAllowed(packageId);
  const estimate = quotePrice(packageId, deliveryEnabled ? fulfillment : "pickup");
  const formRef = useRef<HTMLFormElement>(null);
  const receipt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "error") {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-describedby="error-eventDate"],[aria-invalid="true"]')
        ?.focus();
    }
    if (status === "success") {
      receipt.current?.focus();
      receipt.current?.scrollIntoView({ block: "start" });
    }
  }, [status]);

  function fieldStatus(name: string) {
    return errors[name]
      ? { "aria-invalid": true, "aria-describedby": `error-${name}` }
      : {};
  }

  function errorFor(name: string) {
    return errors[name] && <span id={`error-${name}`} className={styles.error}>{errors[name]}</span>;
  }

  function onPackageChange(next: PackageId) {
    setPackageId(next);
    if (!deliveryAllowed(next)) setFulfillment("pickup");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setMessage("");

    const form = new FormData(event.currentTarget);
    const notes = String(form.get("notes") ?? "");
    const preference = packageId === "single" && gameName ? `I’d like to rent ${gameName}.` : "";
    const payload = {
      eventDate: String(form.get("eventDate") ?? ""),
      eventTown: String(form.get("eventTown") ?? ""),
      packageId,
      fulfillment: deliveryEnabled ? fulfillment : "pickup",
      eventType: String(form.get("eventType") ?? ""),
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      notes: [preference, notes].filter(Boolean).join("\n"),
      company: String(form.get("company") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
        confirmation?: Confirmation;
      };

      if (!response.ok || !data.ok || !data.confirmation) {
        setStatus("error");
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "We could not send that request. Try again.");
        return;
      }

      setConfirmation(data.confirmation);
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "success" && confirmation) {
    const { id, summary } = confirmation;
    const details = [
      ["Reference", id],
      ["Date", summary.eventDate],
      ["Town / ZIP", summary.eventTown],
      ["Package", summary.packageName],
      ["Fulfillment", summary.fulfillmentLabel],
      ["Weekend rental", summary.estimatedPrice === null ? "Custom quote" : formatUsd(summary.estimatedPrice)],
      ["Damage deposit", `${formatUsd(summary.damageDeposit)} refundable`],
      ["Total due at booking", summary.estimatedPrice === null
        ? "To be confirmed"
        : formatUsd(dueAtBooking(summary.estimatedPrice, summary.damageDeposit))],
    ];
    return (
      <div ref={receipt} className={`wrap ${styles.confirmation}`} tabIndex={-1} role="status">
        <h1 className="section-heading">Request received</h1>
        <p>We’ll reply by email with availability. Requesting a quote costs nothing and collects nothing.</p>
        <dl>
          {details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={(event) => {
        const name = event.target.name;
        if (errors[name]) setErrors({ ...errors, [name]: "" });
      }}
      className={`wrap columns ${styles.form}`}
      noValidate
    >
      <div className={styles.dates}>
        <h1 className="section-heading">Check availability</h1>
        <p className="lead">Choose a Friday, Saturday, or Sunday. That date reserves the whole weekend, Friday evening through Sunday evening. We’ll confirm availability by email.</p>
        <EventCalendar
          error={errors.eventDate}
          price={estimate === null ? "Custom" : `${formatUsd(dueAtBooking(estimate))} due`}
          editPackage={() => {
            const field = formRef.current?.querySelector<HTMLElement>("#packageId");
            field?.focus({ preventScroll: true });
            field?.scrollIntoView({ block: "center" });
          }}
          onSelect={() => setErrors({ ...errors, eventDate: "" })}
        />
        <p className={styles.weekdayNote}>
          Need a weekday corporate or winery event? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <div className={styles.details}>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
        <h2>Event details</h2>
        <label>
          Event town or ZIP
          <input
            type="text"
            name="eventTown"
            autoComplete="off"
            defaultValue={town?.name ?? ""}
            placeholder="Santa Rosa"
            required
            {...fieldStatus("eventTown")}
          />
          {errorFor("eventTown")}
        </label>
        <ChoiceField
          label="Event type"
          name="eventType"
          options={events}
          value={eventType}
          onChange={setEventType}
          error={errors.eventType}
        />
        <ChoiceField
          label="Package"
          name="packageId"
          options={packages}
          value={packageId}
          onChange={onPackageChange}
          error={errors.packageId}
        />
        {packageId === "single" ? (
          <>
            <input type="hidden" name="fulfillment" value="pickup" />
            <ChoiceField label="Game" value={gameName} options={gameOptions} onChange={setGameName} />
          </>
        ) : (
          <fieldset>
            <legend>Pickup or delivery</legend>
            <div className={styles.methods}>
              {(["pickup", "delivery"] as const).map((method) => (
                <label key={method}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="fulfillment"
                    value={method}
                    checked={fulfillment === method}
                    disabled={method === "delivery" && !deliveryEnabled}
                    onChange={() => setFulfillment(method)}
                  />
                  {method === "pickup" ? "Pickup" : "Delivery"}
                </label>
              ))}
            </div>
            {errorFor("fulfillment")}
          </fieldset>
        )}
        <p className={styles.methodInfo}>
          {(packageId === "bundle" || packageId === "full") && (
            <strong>{pricing.packages[packageId].tagline}. </strong>
          )}
          {!deliveryEnabled
            ? "Single games are available for curbside pickup in Santa Rosa only."
            : fulfillment === "delivery"
              ? `Delivery and collection within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}.`
              : "We’ll share the Santa Rosa pickup spot when you book."}
        </p>
        <h2>Contact details</h2>
        <label>
          Name
          <input type="text" name="name" autoComplete="name" required {...fieldStatus("name")} />
          {errorFor("name")}
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required {...fieldStatus("email")} />
          {errorFor("email")}
        </label>
        <label>
          Phone <span>(optional)</span>
          <input type="tel" name="phone" autoComplete="tel" {...fieldStatus("phone")} />
          {errorFor("phone")}
        </label>
        <label>
          Notes <span>(optional)</span>
          <textarea
            name="notes"
            rows={1}
            placeholder="Venue or special requests"
            {...fieldStatus("notes")}
          />
          {errorFor("notes")}
        </label>
        {message && <p role="alert" className={styles.error}>{message}</p>}
        <div className={styles.checkout}>
          <RentalCost rental={estimate} />
          <div className={styles.submit}>
            <button type="submit" disabled={status === "submitting"} className="button">
              {status === "submitting" ? "Sending…" : "Send quote request"}
            </button>
            <p>Requesting a quote costs nothing.</p>
          </div>
        </div>
      </div>
    </form>
  );
}
