import type { Metadata } from "next";
import Link from "next/link";
import { ConnectFourTracker } from "@/components/play/ConnectFourTracker";
import { PlayRentalCta } from "@/components/play/PlayRentalCta";

export const metadata: Metadata = {
  title: "Giant Connect Four Rules and Match Tracker",
  description:
    "30-second Giant Connect Four rules: drop one disc per turn, make four in a row, reset with the bottom release bar, and track match wins on your phone.",
  alternates: { canonical: "/play/giant-connect-four" },
};

const rules = [
  {
    title: "One disc per turn",
    body: "Players alternate dropping a single disc into any open column. The disc falls to the lowest empty slot.",
  },
  {
    title: "Four in a row wins",
    body: "The first player to line up four of their discs horizontally, vertically, or diagonally wins the round.",
  },
  {
    title: "Reset with the release bar",
    body: "When the round is over, slide or lift the bottom release bar slowly so the discs drop into the tray. Catch them, restack the bar, and start the next round.",
  },
];

export default function GiantConnectFourPlayPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">
        How to Play / Rules
      </p>
      <h1 className="mt-3 font-serif text-4xl text-forest">
        Giant Connect Four
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Thirty-second rules for the freestanding wooden frame. Track match wins
        without leaving the lawn.
      </p>

      <ol className="mt-8 grid gap-3">
        {rules.map((rule, index) => (
          <li
            key={rule.title}
            className="rounded-2xl border border-line bg-cream p-4"
          >
            <p className="text-sm text-oak">0{index + 1}</p>
            <h2 className="mt-1 font-serif text-2xl text-forest">{rule.title}</h2>
            <p className="mt-2 leading-7 text-muted">{rule.body}</p>
          </li>
        ))}
      </ol>

      <ConnectFourTracker />

      <p className="mt-8 text-sm">
        <Link
          href="/play"
          className="font-semibold text-forest underline decoration-oak/50 underline-offset-4"
        >
          All game rules
        </Link>
      </p>

      <PlayRentalCta />
    </main>
  );
}
