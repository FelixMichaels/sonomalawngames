import type { Metadata } from "next";
import Link from "next/link";
import { CornholeScoreboard } from "@/components/play/CornholeScoreboard";
import { PlayRentalCta } from "@/components/play/PlayRentalCta";

export const metadata: Metadata = {
  title: "Cornhole Rules and Scoreboard",
  description:
    "30-second cornhole rules: 27 ft regulation or 21 ft casual, 3 points in the hole, 1 on the board, cancellation scoring, first to 21, plus a mobile scoreboard.",
  alternates: { canonical: "/play/cornhole" },
};

const rules = [
  {
    title: "Set the boards",
    body: "Place the front edges 27 feet apart for regulation play, or 21 feet for casual backyard rounds. Leave a clear lane between the boards.",
  },
  {
    title: "Toss and score",
    body: "A bag in the hole is 3 points. A bag that stays on the board is 1 point. A bag on the ground scores 0.",
  },
  {
    title: "Cancellation scoring",
    body: "Each round, both teams add their points. The lower score cancels the same amount from the higher score, so only the difference is added to the leading team.",
  },
  {
    title: "Win the match",
    body: "First team to 21 wins. Use House / Casual Rules on the scoreboard if you want exact 21, where going over busts that team back to 15.",
  },
];

export default function CornholePlayPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">
        How to Play / Rules
      </p>
      <h1 className="mt-3 font-serif text-4xl text-forest">Cornhole</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Thirty-second rules for the wooden boards on this lawn. Keep score on
        the phone in your hand.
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

      <aside className="mt-4 rounded-2xl border border-oak/40 bg-linen-deep p-4">
        <h2 className="font-serif text-xl text-forest">House / Casual Rules</h2>
        <p className="mt-2 leading-7 text-muted">
          Standard play is first to 21 or more. House rules require exactly 21:
          if a team goes over, that team busts back to 15. Switch modes on the
          scoreboard.
        </p>
      </aside>

      <CornholeScoreboard />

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
