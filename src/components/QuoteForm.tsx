"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  deliveryAllowed,
  formatUsd,
  pricing,
  quotePrice,
  type FulfillmentId,
  type PackageId,
} from "@/config/pricing";
import { eventTypes } from "@/lib/inquiry";

export type QuoteDefaults = {
  packageId?: PackageId;
  fulfillment?: FulfillmentId;
  eventTown?: string;
  eventType?: (typeof eventTypes)[number];
};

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

const fieldClass =
  "mt-1 w-full rounded-xl border border-line bg-cream px-3 py-2.5 text-ink outline-none ring-oak focus:ring-2";

export function QuoteForm({
  defaults,
  compact = false,
}: {
  defaults?: QuoteDefaults;
  compact?: boolean;
}) {
  const [packageId, setPackageId] = useState<PackageId>(
    defaults?.packageId ?? "bundle",
  );
  const [fulfillment, setFulfillment] = useState<FulfillmentId>(
    defaults?.packageId === "single"
      ? "pickup"
      : (defaults?.fulfillment ?? "pickup"),
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const deliveryEnabled = deliveryAllowed(packageId);
  const estimate = useMemo(
    () => quotePrice(packageId, deliveryEnabled ? fulfillment : "pickup"),
    [packageId, fulfillment, deliveryEnabled],
  );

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
    const payload = {
      eventDate: String(form.get("eventDate") ?? ""),
      eventTown: String(form.get("eventTown") ?? ""),
      packageId,
      fulfillment: deliveryEnabled ? fulfillment : "pickup",
      eventType: String(form.get("eventType") ?? ""),
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      notes: String(form.get("notes") ?? ""),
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
    return (
      <div className="rounded-2xl border border-line bg-cream p-5" aria-live="polite">
        <p className="text-sm uppercase tracking-[0.18em] text-oak">Request received</p>
        <h3 className="mt-2 font-serif text-2xl text-forest">
          We have your date request
        </h3>
        <p className="mt-2 text-muted">
          This is an inquiry, not a confirmed booking. We will reply by email
          with availability.
        </p>
        <dl className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Reference</dt>
            <dd>{confirmation.id}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Date</dt>
            <dd>{confirmation.summary.eventDate}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Town / ZIP</dt>
            <dd>{confirmation.summary.eventTown}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Package</dt>
            <dd>{confirmation.summary.packageName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Fulfillment</dt>
            <dd>{confirmation.summary.fulfillmentLabel}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Estimate</dt>
            <dd>
              {confirmation.summary.estimatedPrice === null
                ? "Custom quote"
                : formatUsd(confirmation.summary.estimatedPrice)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Damage deposit</dt>
            <dd>{formatUsd(confirmation.summary.damageDeposit)} refundable</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block text-sm font-medium text-forest">
          Event date
          <input
            className={fieldClass}
            type="date"
            name="eventDate"
            required
          />
          {errors.eventDate ? (
            <span className="mt-1 block text-sm text-oak-deep">{errors.eventDate}</span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-forest">
          Event town or ZIP
          <input
            className={fieldClass}
            type="text"
            name="eventTown"
            defaultValue={defaults?.eventTown ?? ""}
            placeholder="Santa Rosa or 95404"
            required
          />
          {errors.eventTown ? (
            <span className="mt-1 block text-sm text-oak-deep">{errors.eventTown}</span>
          ) : null}
        </label>
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block text-sm font-medium text-forest">
          Package
          <select
            className={fieldClass}
            value={packageId}
            onChange={(event) => onPackageChange(event.target.value as PackageId)}
          >
            <option value="single">Single Game</option>
            <option value="bundle">3-Game Bundle</option>
            <option value="full">Full 6-Game Pack</option>
            <option value="custom">Custom</option>
          </select>
        </label>
        <fieldset>
          <legend className="text-sm font-medium text-forest">Fulfillment</legend>
          <div className="mt-2 grid gap-2">
            <label className="flex items-start gap-2 text-sm">
              <input
                type="radio"
                name="fulfillment"
                checked={fulfillment === "pickup"}
                onChange={() => setFulfillment("pickup")}
              />
              <span>Santa Rosa Curbside Pickup</span>
            </label>
            <label
              className={`flex items-start gap-2 text-sm ${deliveryEnabled ? "" : "opacity-50"}`}
            >
              <input
                type="radio"
                name="fulfillment"
                checked={fulfillment === "delivery"}
                disabled={!deliveryEnabled}
                onChange={() => setFulfillment("delivery")}
              />
              <span>
                Local Delivery within {pricing.deliveryRadiusMiles} miles
                {deliveryEnabled
                  ? ""
                  : " — not offered on a Single Game"}
              </span>
            </label>
          </div>
          {errors.fulfillment ? (
            <span className="mt-1 block text-sm text-oak-deep">{errors.fulfillment}</span>
          ) : null}
        </fieldset>
      </div>

      <label className="block text-sm font-medium text-forest">
        Event type
        <select
          className={fieldClass}
          name="eventType"
          defaultValue={defaults?.eventType ?? "Birthday/Backyard"}
        >
          {eventTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block text-sm font-medium text-forest">
          Name
          <input className={fieldClass} type="text" name="name" required />
          {errors.name ? (
            <span className="mt-1 block text-sm text-oak-deep">{errors.name}</span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-forest">
          Email
          <input className={fieldClass} type="email" name="email" required />
          {errors.email ? (
            <span className="mt-1 block text-sm text-oak-deep">{errors.email}</span>
          ) : null}
        </label>
      </div>

      <label className="block text-sm font-medium text-forest">
        Phone <span className="font-normal text-muted">(optional)</span>
        <input className={fieldClass} type="tel" name="phone" />
        {errors.phone ? (
          <span className="mt-1 block text-sm text-oak-deep">{errors.phone}</span>
        ) : null}
      </label>

      <label className="block text-sm font-medium text-forest">
        Notes
        <textarea
          className={`${fieldClass} min-h-24`}
          name="notes"
          placeholder="Guest count, venue notes, or a custom mix of games"
        />
      </label>

      <div className="flex flex-col gap-3 rounded-2xl bg-linen-deep px-4 py-3 text-sm text-forest sm:flex-row sm:items-center sm:justify-between">
        <p>
          Weekend estimate:{" "}
          <strong>
            {estimate === null ? "Custom quote" : formatUsd(estimate)}
          </strong>
          {" · "}
          {formatUsd(pricing.damageDeposit)} refundable damage deposit
        </p>
        <p className="text-muted">{pricing.pickupSummary}</p>
      </div>

      {message ? (
        <p className="text-sm text-oak-deep" aria-live="polite">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-forest px-5 py-3 text-sm font-semibold text-linen transition hover:bg-forest-soft disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send quote request"}
      </button>
    </form>
  );
}
