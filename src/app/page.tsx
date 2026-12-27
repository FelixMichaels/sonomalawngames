import type { Metadata } from "next";
import Link from "next/link";
import { GameArt } from "@/components/GameArt";
import { JsonLd } from "@/components/JsonLd";
import { PackageEstimator } from "@/components/PackageEstimator";
import { QuoteButton } from "@/components/QuoteProvider";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { games, inventorySummary } from "@/config/games";
import { formatUsd, pricing } from "@/config/pricing";
import { faqPreview } from "@/data/faqs";
import { localBusinessJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={localBusinessJsonLd()} />

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-oak">
              Santa Rosa · Sonoma County
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-forest sm:text-6xl">
              Yard game rentals in Santa Rosa and Sonoma County
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              Handcrafted wooden cornhole, Giant Jenga, and Giant Connect Four
              for weddings, wineries, backyard parties, and corporate mixers.
              Six games, built for a weekend on the lawn.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteButton className="rounded-full bg-forest px-6 py-3 text-center text-sm font-semibold text-linen hover:bg-forest-soft">
                Get an instant quote
              </QuoteButton>
              <Link
                href="/packages"
                className="rounded-full border border-forest px-6 py-3 text-center text-sm font-semibold text-forest"
              >
                See packages
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted">
              3-Game Bundle from {formatUsd(pricing.packages.bundle.pickup)}{" "}
              pickup · {formatUsd(pricing.packages.bundle.delivery)} delivered
              within {pricing.deliveryRadiusMiles} miles
            </p>
          </div>
          <PackageEstimator heading="Price a weekend" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-oak">Inventory</p>
            <h2 className="mt-2 font-serif text-4xl text-forest">The six games</h2>
          </div>
          <p className="max-w-md text-muted">{inventorySummary}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {games.map((game) => (
            <article
              key={game.id}
              className="overflow-hidden rounded-3xl border border-line bg-cream"
            >
              <GameArt
                gameId={game.id}
                title={`${game.name} illustration`}
                className="h-48 w-full"
              />
              <div className="p-5">
                <p className="text-sm text-oak">{game.quantity} sets</p>
                <h3 className="mt-1 font-serif text-2xl text-forest">{game.name}</h3>
                <p className="mt-2 text-muted">{game.short}</p>
              </div>
            </article>
          ))}
        </div>
        <Link
          href="/games"
          className="mt-6 inline-block text-sm font-semibold text-forest underline decoration-oak/50 underline-offset-4"
        >
          Game specs and event fit
        </Link>
      </section>

      <section className="bg-linen-deep">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm uppercase tracking-[0.18em] text-oak">How it works</p>
          <h2 className="mt-2 font-serif text-4xl text-forest">Three steps to the lawn</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Request a date",
                body: "Send the weekend, town or ZIP, package, and whether you want pickup or delivery. This is an inquiry, not a payment.",
              },
              {
                step: "02",
                title: "Confirm the handoff",
                body: `${pricing.pickupSummary} Bundle delivery is available within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}.`,
              },
              {
                step: "03",
                title: "Play the weekend",
                body: `Keep the games through the agreed return window. The ${formatUsd(pricing.damageDeposit)} damage deposit is refundable after the sets come back complete.`,
              },
            ].map((item) => (
              <li key={item.step} className="rounded-3xl border border-line bg-cream p-6">
                <p className="font-serif text-3xl text-oak">{item.step}</p>
                <h3 className="mt-3 font-serif text-2xl text-forest">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="service-area" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <p className="text-sm uppercase tracking-[0.18em] text-oak">Service area</p>
        <h2 className="mt-2 font-serif text-4xl text-forest">
          Sonoma County towns we serve
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Based in Santa Rosa. Pickup is the default. Delivery is for bundles
          within {pricing.deliveryRadiusMiles} miles of {pricing.deliveryOrigin}.
        </p>
        <div className="mt-8">
          <ServiceAreaMap />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-oak">FAQ</p>
              <h2 className="mt-2 font-serif text-4xl text-forest">Before you book</h2>
            </div>
            <Link href="/faq" className="text-sm font-semibold text-forest underline decoration-oak/50 underline-offset-4">
              Full rental policy
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faqPreview.map((item) => (
              <article key={item.question} className="rounded-2xl border border-line bg-linen p-5">
                <h3 className="font-serif text-xl text-forest">{item.question}</h3>
                <p className="mt-2 text-muted">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="inquiry"
        className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-oak">Quote request</p>
          <h2 className="mt-2 font-serif text-4xl text-forest">
            Check a weekend
          </h2>
          <p className="mt-3 text-muted">
            Share the date and town. We reply with availability. Single games
            stay on Santa Rosa curbside pickup; delivery is for bundles within{" "}
            {pricing.deliveryRadiusMiles} miles.
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-cream p-5 sm:p-7">
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
