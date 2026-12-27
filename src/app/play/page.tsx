import type { Metadata } from "next";
import { GameLineup } from "@/components/GameLineup";

export const metadata: Metadata = {
  title: "Lawn Game Rules and Scorekeeping",
  description:
    "Quick rules and scorekeeping for Wooden Cornhole, Giant Jenga, and Giant Connect Four at Sonoma County weddings, winery gatherings and backyard parties.",
  alternates: { canonical: "/play" },
};

export default function PlayHubPage() {
  return (
    <main className="wrap pb-16 lg:pb-24">
      <header className="page-intro">
        <h1 className="page-heading">How to play</h1>
        <p className="lead">Pick your game for the rules and a scorekeeper on this phone.</p>
      </header>
      <GameLineup play />
    </main>
  );
}
