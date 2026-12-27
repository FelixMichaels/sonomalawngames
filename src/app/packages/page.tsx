import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PackageEstimator } from "@/components/PackageEstimator";
import { formatUsd, listedPackages, pricing } from "@/config/pricing";
import { serviceJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Yard Game Rental Packages | Sonoma County",
  description:
    "Weekend yard game rental packages in Sonoma County: Single Game pickup, 3-Game Bundle, and Full 6-Game Pack. Delivery within 20 miles of Downtown Santa Rosa.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  const packages = listedPackages();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={serviceJsonLd()} />
      <p className="text-sm uppercase tracking-[0.18em] text-oak">Pricing</p>
      <h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">
        Packages and pricing
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
        Weekend rentals. Single games are Santa Rosa curbside pickup only.
        Delivery is offered on the 3-Game Bundle and Full 6-Game Pack within{" "}
        {pricing.deliveryRadiusMiles} miles of {pricing.deliveryOrigin}, and
        includes drop-off and pickup. A {formatUsd(pricing.damageDeposit)}{" "}
        refundable damage deposit applies to every booking.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {packages.map((pack) => (
          <article key={pack.id} className="rounded-3xl border border-line bg-cream p-6">
            <p className="text-sm text-oak">{pack.tagline}</p>
            <h2 className="mt-2 font-serif text-3xl text-forest">{pack.name}</h2>
            <p className="mt-3 text-muted">{pack.description}</p>
            <p className="mt-5 font-serif text-4xl text-forest">
              {formatUsd(pack.pickup)}
              <span className="ml-2 text-base font-sans text-muted">pickup</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              {pack.delivery === null
                ? "Delivery not offered"
                : `${formatUsd(pack.delivery)} delivered within ${pricing.deliveryRadiusMiles} miles`}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <PackageEstimator heading="Build a weekend estimate" />
      </div>
    </main>
  );
}
