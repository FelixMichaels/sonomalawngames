import type { Metadata } from "next";
import Link from "next/link";
import { GameArt } from "@/components/GameArt";
import { QuoteButton } from "@/components/QuoteProvider";
import { games, inventorySummary } from "@/config/games";
import { formatUsd, pricing } from "@/config/pricing";

export const metadata: Metadata = {
  title: "Cornhole, Giant Jenga and Giant Connect Four Rentals | Santa Rosa",
  description:
    "Specs and event fit for the six handcrafted games we rent: two wooden cornhole sets, two Giant Jenga sets, and two Giant Connect Four sets in Santa Rosa.",
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">The games</p>
      <h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">The games</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
        {inventorySummary} Each set is handcrafted wood, chosen because it looks
        right on a wedding lawn and holds up to a backyard weekend. A Single
        Game is {formatUsd(pricing.packages.single.pickup)} with Santa Rosa
        curbside pickup only.
      </p>

      <div className="mt-12 grid gap-12">
        {games.map((game) => (
          <article
            key={game.id}
            className="grid gap-8 overflow-hidden rounded-3xl border border-line bg-cream lg:grid-cols-[0.9fr_1.1fr]"
          >
            <GameArt
              gameId={game.id}
              title={`${game.name} set illustration`}
              className="h-64 w-full lg:h-full"
            />
            <div className="p-6 lg:py-8 lg:pr-8">
              <p className="text-sm text-oak">{game.quantity} owned</p>
              <h2 className="mt-1 font-serif text-3xl text-forest">{game.name}</h2>
              <p className="mt-3 leading-7 text-muted">{game.description}</p>
              <dl className="mt-5 grid gap-2 text-sm">
                {game.specs.map((spec) => (
                  <div key={spec.label} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                    <dt className="font-medium text-forest">{spec.label}</dt>
                    <dd className="text-muted">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 leading-7 text-ink/90">{game.eventFit}</p>
              <Link
                href={`/play/${game.id}`}
                className="mt-4 inline-block text-sm font-semibold text-forest underline decoration-oak/50 underline-offset-4"
              >
                How to Play / Rules
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <QuoteButton className="rounded-full bg-forest px-5 py-3 text-sm font-semibold text-linen">
          Request a game
        </QuoteButton>
      </div>
    </main>
  );
}
