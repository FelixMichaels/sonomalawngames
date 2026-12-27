import type { Metadata } from "next";
import { ConnectFourTracker } from "@/components/play/ConnectFourTracker";
import { PlayGuide } from "@/components/play/PlayGuide";

export const metadata: Metadata = {
  title: "Giant Connect Four Rules and Match Tracker",
  description:
    "Giant Connect Four rules. Drop one disc per turn, make four in a row, reset with the bottom release bar, and track match wins on your phone.",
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
    <PlayGuide
      name="Giant Connect Four"
      rules={rules}
    >
      <ConnectFourTracker />
    </PlayGuide>
  );
}
