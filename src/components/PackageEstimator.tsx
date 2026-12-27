"use client";

import { useMemo, useState } from "react";
import {
  deliveryAllowed,
  formatUsd,
  listedPackages,
  pricing,
  quotePrice,
  type FulfillmentId,
  type PackageId,
} from "@/config/pricing";
import { QuoteButton } from "@/components/QuoteProvider";

export function PackageEstimator({
  heading = "Estimate a weekend",
}: {
  heading?: string;
}) {
  const packages = listedPackages();
  const [packageId, setPackageId] = useState<PackageId>("bundle");
  const [fulfillment, setFulfillment] = useState<FulfillmentId>("pickup");

  const deliveryEnabled = deliveryAllowed(packageId);
  const activeFulfillment = deliveryEnabled ? fulfillment : "pickup";
  const price = useMemo(
    () => quotePrice(packageId, activeFulfillment),
    [packageId, activeFulfillment],
  );
  const selected = pricing.packages[packageId];

  function choosePackage(next: PackageId) {
    setPackageId(next);
    if (!deliveryAllowed(next)) setFulfillment("pickup");
  }

  return (
    <div className="rounded-3xl border border-line bg-cream p-5 sm:p-7">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">Instant quote</p>
      <h2 className="mt-2 font-serif text-3xl text-forest">{heading}</h2>
      <p className="mt-2 text-muted">
        Weekend rates from the current price list. Delivery adds{" "}
        {formatUsd(pricing.packages.bundle.deliveryFee)} and is offered on
        bundles within {pricing.deliveryRadiusMiles} miles of{" "}
        {pricing.deliveryOrigin}.
      </p>

      <div className="mt-6 grid gap-3">
        {packages.map((pack) => (
          <button
            key={pack.id}
            type="button"
            onClick={() => choosePackage(pack.id)}
            className={`rounded-2xl border px-4 py-3 text-left transition ${
              packageId === pack.id
                ? "border-oak bg-linen"
                : "border-line bg-cream hover:border-oak/60"
            }`}
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-serif text-xl text-forest">{pack.name}</span>
              <span className="text-sm text-muted">
                from {formatUsd(pack.pickup)}
              </span>
            </span>
            <span className="mt-1 block text-sm text-muted">{pack.includes}</span>
          </button>
        ))}
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-forest">Fulfillment</legend>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm">
            <input
              type="radio"
              name="estimator-fulfillment"
              checked={activeFulfillment === "pickup"}
              onChange={() => setFulfillment("pickup")}
            />
            Santa Rosa pickup
          </label>
          <label
            className={`flex flex-1 items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm ${
              deliveryEnabled ? "" : "opacity-50"
            }`}
          >
            <input
              type="radio"
              name="estimator-fulfillment"
              checked={activeFulfillment === "delivery"}
              disabled={!deliveryEnabled}
              onChange={() => setFulfillment("delivery")}
            />
            Delivery within {pricing.deliveryRadiusMiles} mi
          </label>
        </div>
        {!deliveryEnabled ? (
          <p className="mt-2 text-sm text-muted">
            Single games are Santa Rosa curbside pickup only.
          </p>
        ) : null}
      </fieldset>

      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-muted">{selected.name} · weekend</p>
          <p className="font-serif text-4xl text-forest">
            {price === null ? "—" : formatUsd(price)}
          </p>
          <p className="mt-1 text-sm text-muted">
            Plus {formatUsd(pricing.damageDeposit)} refundable damage deposit
          </p>
        </div>
        <QuoteButton
          className="rounded-full bg-oak px-5 py-3 text-sm font-semibold text-cream hover:bg-oak-deep"
          defaults={{ packageId, fulfillment: activeFulfillment }}
        >
          Request this package
        </QuoteButton>
      </div>
    </div>
  );
}
