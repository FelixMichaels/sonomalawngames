import type { Metadata } from "next";
import Link from "next/link";
import { JengaTurnCounter } from "@/components/play/JengaTurnCounter";
import { PlayRentalCta } from "@/components/play/PlayRentalCta";

export const metadata: Metadata = {
  title: "Giant Jenga Rules and Turn Counter",
  description:
    "30-second Giant Jenga rules: stack on the crate, one-hand pulls, 10-second settle, outdoor safety, party twists, and a blocks-pulled counter.",
  alternates: { canonical: "/play/giant-jenga" },
};

const rules = [
  {
    title: "Build on the crate",
    body: "Set the included sturdy base or crate on flat ground. Stack three blocks per row, rotating each layer 90 degrees, until the tower is complete.",
  },
  {
    title: "One hand only",
    body: "Use one hand to loosen and pull a block. You may touch the tower to test a block, then complete the pull with that same hand.",
  },
  {
    title: "Where you may pull",
    body: "Take a block from any row below the highest completed row. Place it flat on the top, finishing a new row of three before play continues.",
  },
  {
    title: "Ten-second settle",
    body: "After you set the block, the tower gets about 10 seconds to settle. If it is still standing, play moves to the next guest.",
  },
];

const twists = [
  "Write a toast, trivia question, or dance move on a few blocks before the first pull.",
  "Play a silent round: no coaching from the sidelines.",
  "Use your non-dominant hand for one full trip around the circle.",
];

export default function GiantJengaPlayPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">
        How to Play / Rules
      </p>
      <h1 className="mt-3 font-serif text-4xl text-forest">Giant Jenga</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Thirty-second rules for the oversized hardwood tower. Pull, stack, and
        keep the count on your phone.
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

      <section className="mt-4 rounded-2xl border border-line bg-cream p-4">
        <h2 className="font-serif text-2xl text-forest">Party twists</h2>
        <ul className="mt-3 grid gap-2 text-muted">
          {twists.map((twist) => (
            <li key={twist} className="leading-7">
              {twist}
            </li>
          ))}
        </ul>
      </section>

      <aside className="mt-4 rounded-2xl border border-oak/40 bg-linen-deep p-4">
        <h2 className="font-serif text-xl text-forest">Outdoor safety</h2>
        <p className="mt-2 leading-7 text-muted">
          Play on flat ground. Keep little kids clear of the timber zone so a
          falling hardwood block cannot land on toes or drinks.
        </p>
      </aside>

      <JengaTurnCounter />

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
