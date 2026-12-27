import Link from "next/link";
import { formatUsd, pricing } from "@/config/pricing";
import type { Town } from "@/config/towns";
import { townCopy } from "@/data/town-copy";
import { JsonLd } from "@/components/JsonLd";
import { QuoteButton } from "@/components/QuoteProvider";
import { serviceJsonLd } from "@/lib/schema";

export function TownLanding({ town }: { town: Town }) {
  const copy = townCopy[town.slug];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={serviceJsonLd({
          name: town.primaryPhrase,
          areaServed: town.name,
          path: `/${town.slug}`,
        })}
      />
      <p className="text-sm uppercase tracking-[0.18em] text-oak">{copy.kicker}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl text-forest sm:text-5xl">
        {town.h1}
      </h1>
      <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-ink/90">
        {copy.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="mt-12 overflow-hidden rounded-3xl border border-line bg-cream">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-serif text-2xl text-forest">Weekend packages</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-linen-deep text-forest">
              <tr>
                <th className="px-5 py-3 font-medium">Package</th>
                <th className="px-5 py-3 font-medium">Pickup</th>
                <th className="px-5 py-3 font-medium">Delivery</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line">
                <td className="px-5 py-3">Single Game</td>
                <td className="px-5 py-3">{formatUsd(pricing.packages.single.pickup)}</td>
                <td className="px-5 py-3">Not offered</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-5 py-3">3-Game Bundle</td>
                <td className="px-5 py-3">{formatUsd(pricing.packages.bundle.pickup)}</td>
                <td className="px-5 py-3">{formatUsd(pricing.packages.bundle.delivery)}</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-5 py-3">Full 6-Game Pack</td>
                <td className="px-5 py-3">{formatUsd(pricing.packages.full.pickup)}</td>
                <td className="px-5 py-3">{formatUsd(pricing.packages.full.delivery)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="px-5 py-4 text-sm text-muted">{copy.pickupNote}</p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-3xl text-forest">{town.name} questions</h2>
        <div className="mt-6 grid gap-4">
          {copy.faqs.map((item) => (
            <article key={item.question} className="rounded-2xl border border-line bg-cream p-5">
              <h3 className="font-serif text-xl text-forest">{item.question}</h3>
              <p className="mt-2 text-muted">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 flex flex-col gap-4 rounded-3xl bg-forest px-6 py-8 text-linen sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-3xl">Request a {town.name} date</h2>
          <p className="mt-2 max-w-xl text-linen/80">
            Tell us the weekend, the package, and whether you want pickup or
            delivery. We confirm availability by email.
          </p>
        </div>
        <QuoteButton
          className="rounded-full bg-oak px-5 py-3 text-sm font-semibold text-cream"
          defaults={{ eventTown: town.name, packageId: "bundle" }}
        >
          Request a date
        </QuoteButton>
      </section>

      <nav className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-forest">
        <Link href="/packages" className="underline decoration-oak/50 underline-offset-4">
          Packages
        </Link>
        <Link href="/games" className="underline decoration-oak/50 underline-offset-4">
          Games
        </Link>
        <Link href="/faq" className="underline decoration-oak/50 underline-offset-4">
          FAQ
        </Link>
        {town.neighbors.map((neighbor) => (
          <Link
            key={neighbor.href}
            href={neighbor.href}
            className="underline decoration-oak/50 underline-offset-4"
          >
            {neighbor.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
