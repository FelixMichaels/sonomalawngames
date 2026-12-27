import type { Metadata } from "next";
import { JengaTurnCounter } from "@/components/play/JengaTurnCounter";
import { PlayGuide } from "@/components/play/PlayGuide";

export const metadata: Metadata = {
  title: "Giant Jenga Rules and Turn Counter",
  description:
    "Giant Jenga rules including stack on the crate, one-hand pulls, 10-second settle, outdoor safety, party twists, and a blocks-pulled counter.",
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

export default function GiantJengaPlayPage() {
  return (
    <PlayGuide
      name="Giant Jenga"
      rules={rules}
      extra={
        <>
          <aside>
            <h2>Outdoor safety</h2>
            <p>Play on level ground with an adult nearby. Keep little kids, feet and drinks well clear of falling blocks.</p>
          </aside>
          <details>
            <summary>Party twists</summary>
            <p>Try one silent round with no coaching, use your non-dominant hand, or give the next player a trivia question before their turn.</p>
          </details>
        </>
      }
    >
      <JengaTurnCounter />
    </PlayGuide>
  );
}
