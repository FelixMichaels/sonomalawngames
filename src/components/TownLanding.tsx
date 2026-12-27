import Image from "next/image";
import Link from "next/link";
import { CalendarIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Questions } from "@/components/Questions";
import { QuoteLink } from "@/components/QuoteLink";
import { DepositLink } from "@/components/RentalCost";
import { formatUsd, listedPackages, pricing } from "@/config/pricing";
import type { Town } from "@/config/towns";
import { townCopy } from "@/data/town-copy";
import { serviceJsonLd } from "@/lib/schema";

export function TownLanding({ town }: { town: Town }) {
  const copy = townCopy[town.slug];

  return (
    <main className="wrap sections">
      <JsonLd data={serviceJsonLd({
        name: town.primaryPhrase,
        areaServed: town.name,
        path: `/${town.slug}`,
      })} />
      <header className="columns town-intro">
        <div>
          <h1 className="page-heading">{town.h1}</h1>
          <p className="lead">{copy.intro}</p>
          <QuoteLink className="button">
            <CalendarIcon /> Check availability
          </QuoteLink>
        </div>
        <div className="photo">
          <Image
            src={`/images/${copy.image}.webp`}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 850px) 118vw, (min-width: 1500px) 1000px, 75vw"
            style={{ objectPosition: copy.image === "cornhole" ? "50%" : "100%" }}
          />
        </div>
      </header>
      <section className="columns split-section">
        <div>
          <h2 className="section-heading">Weekend packages</h2>
          <p className="lead">{copy.pickupNote}</p>
          <Link href="/packages" className="text-link">
            Compare packages
          </Link>
        </div>
        <div>
          <table className="town-rates">
            <thead>
              <tr>
                <th scope="col">Package</th>
                <th scope="col">Pickup</th>
                <th scope="col">Delivered</th>
              </tr>
            </thead>
            <tbody>
              {listedPackages().map((pack) => (
                <tr key={pack.id}>
                  <th scope="row">
                    {pack.name}
                    <span className="mt-1 block font-sans text-sm font-normal text-muted">{pack.tagline}</span>
                  </th>
                  <td>{formatUsd(pack.pickup)}</td>
                  <td>{pack.delivery === null ? "Pickup only" : formatUsd(pack.delivery)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-muted">
            When you confirm a booking, we collect the rental price plus a <DepositLink />.
            We refund the deposit in full within 24 hours of Sunday evening return.
            Pickup is in Santa Rosa. We deliver and collect bundles within{" "}
            {pricing.deliveryRadiusMiles} miles of {pricing.deliveryOrigin}.
          </p>
        </div>
      </section>
      <section className="columns split-section">
        <div>
          <h2 className="section-heading">{town.name} questions</h2>
          <Link href="/faq" className="text-link">Full rental policy</Link>
        </div>
        <Questions items={copy.faqs} />
      </section>
      <nav aria-label="Nearby towns" className="nearby">
        {town.neighbors.map(({ href, label }) => (
          <Link href={href} key={href} className="text-link">{label}</Link>
        ))}
      </nav>
    </main>
  );
}
