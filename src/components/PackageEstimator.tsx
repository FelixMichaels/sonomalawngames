"use client";

import Link from "next/link";
import { useState } from "react";
import {
  formatUsd,
  listedPackages,
  pricing,
  quotePrice,
  type FulfillmentId,
} from "@/config/pricing";
import { RentalCost } from "./RentalCost";
import { QuoteLink } from "@/components/QuoteLink";
import { CalendarIcon } from "@/components/Icons";
import styles from "./PackageEstimator.module.css";

const packages = listedPackages();
type ListedPackage = (typeof packages)[number]["id"];

export function PackageEstimator({ standalone = false }: { standalone?: boolean }) {
  const [packageId, setPackageId] = useState<ListedPackage>("bundle");
  const [fulfillment, setFulfillment] = useState<FulfillmentId>("pickup");
  const price = quotePrice(packageId, fulfillment)!;
  const Heading = standalone ? "h1" : "h2";

  return (
    <section className={styles.rates} id="packages">
      <div className={`wrap columns ${styles.inner}`}>
        <div className={styles.intro}>
          <Heading className="section-heading">
            {standalone ? "Packages & pricing" : "Weekend rentals"}
          </Heading>
          <p>
            Pick up curbside in Santa Rosa on Friday and return on Sunday.
            We’ll confirm times when you book.
          </p>
          <p>
            We deliver and collect bundles within {pricing.deliveryRadiusMiles} miles of{" "}
            {pricing.deliveryOrigin}. Single games are pickup only.
          </p>
          {standalone ? (
            <Link className="text-link" href="/games">
              Explore the games
            </Link>
          ) : (
            <Link className="text-link" href="/packages">
              All package details
            </Link>
          )}
        </div>
        <div className={styles.picker}>
          <table>
            <caption className="sr-only">Select a weekend rental price</caption>
            <thead>
              <tr>
                <th scope="col">Choose a package</th>
                <th scope="col">Pickup</th>
                <th scope="col">Delivered</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pack) => (
                <tr key={pack.id}>
                  <th scope="row">
                    {pack.name}
                    <span>{pack.tagline}</span>
                  </th>
                  {(["pickup", "delivery"] as const).map((method) => {
                    const rate = pack[method];
                    return (
                      <td key={method}>
                        {rate === null ? (
                          <span className={styles.unavailable}>Pickup only</span>
                        ) : (
                          <button
                            type="button"
                            aria-label={`${pack.name}, ${method}, ${formatUsd(rate)}`}
                            aria-pressed={packageId === pack.id && fulfillment === method}
                            onClick={() => {
                              setPackageId(pack.id);
                              setFulfillment(method);
                            }}
                          >
                            {formatUsd(rate)}
                          </button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.estimate}>
            <RentalCost rental={price} linkToPolicy />
            <QuoteLink className="button sun" defaults={{ packageId, fulfillment }}>
              <CalendarIcon /> Check availability
            </QuoteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
