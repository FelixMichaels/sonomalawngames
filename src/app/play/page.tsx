import type { Metadata } from "next";
import Link from "next/link";
import { GameArt } from "@/components/GameArt";
import { PlayRentalCta } from "@/components/play/PlayRentalCta";
import { games } from "@/config/games";

export const metadata: Metadata = {
  title: "Lawn Game Rules and Scorekeeping",
  description:
    "Scan-friendly rules and scorekeeping for Wooden Cornhole, Giant Jenga, and Giant Connect Four. Built for guests at Sonoma County weddings, wineries, and park parties.",
  alternates: { canonical: "/play" },
};

const playCopy: Record<
  (typeof games)[number]["id"],
  { href: string; blurb: string }
> = {
  cornhole: {
    href: "/play/cornhole",
    blurb: "Board distance, cancellation scoring, first to 21, and a live scoreboard.",
  },
  "giant-jenga": {
    href: "/play/giant-jenga",
    blurb: "One-hand pulls, the 10-second settle, outdoor safety, and a timber counter.",
  },
  "giant-connect-four": {
    href: "/play/giant-connect-four",
    blurb: "Drop one disc, make four in a row, and track match wins on your phone.",
  },
};

export default function PlayHubPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">On the lawn</p>
      <h1 className="mt-3 font-serif text-4xl text-forest">Game rules</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Instant rules and scorekeeping for the Sonoma Lawn Games sets. Open a
        game, play the round, then book the same handcrafted boards for your
        next Sonoma County event.
      </p>

      <div className="mt-8 grid gap-4">
        {games.map((game) => {
          const copy = playCopy[game.id];
          return (
            <Link
              key={game.id}
              href={copy.href}
              className="overflow-hidden rounded-3xl border border-line bg-cream"
            >
              <GameArt
                gameId={game.id}
                title={`${game.name} illustration`}
                className="h-36 w-full"
              />
              <div className="p-5">
                <h2 className="font-serif text-2xl text-forest">{game.name}</h2>
                <p className="mt-2 text-muted">{copy.blurb}</p>
                <p className="mt-3 text-sm font-semibold text-forest underline decoration-oak/50 underline-offset-4">
                  How to Play / Rules
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8">
        <Link
          href="/packages"
          className="inline-flex w-full items-center justify-center rounded-full bg-forest px-5 py-3 text-center text-sm font-semibold text-linen"
        >
          Rent these games for your Sonoma event
        </Link>
      </div>

      <PlayRentalCta />
    </main>
  );
}
