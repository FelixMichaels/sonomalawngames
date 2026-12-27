import type { Metadata } from "next";
import { CornholeScoreboard } from "@/components/play/CornholeScoreboard";
import { PlayGuide } from "@/components/play/PlayGuide";

export const metadata: Metadata = {
  title: "Cornhole Rules and Scoreboard",
  description:
    "Cornhole rules for 27 ft regulation or 21 ft casual, 3 points in the hole, 1 on the board, cancellation scoring, first to 21, plus a mobile scoreboard.",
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
    body: "The first team to reach 21 or more wins under standard rules.",
  },
];

export default function CornholePlayPage() {
  return (
    <PlayGuide
      name="Cornhole"
      rules={rules}
      extra={
        <aside>
          <h2>House rules</h2>
          <p>For a longer game, choose Exact 21 on the scoreboard. Go over 21 and your team drops back to 15.</p>
        </aside>
      }
    >
      <CornholeScoreboard />
    </PlayGuide>
  );
}
