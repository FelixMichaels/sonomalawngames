import type { Metadata } from "next";
import Link from "next/link";
import { GameArt } from "@/components/GameArt";
import { JsonLd } from "@/components/JsonLd";
import { PackageEstimator } from "@/components/PackageEstimator";
import { Questions } from "@/components/Questions";
import { QuoteLink } from "@/components/QuoteLink";
import { games } from "@/config/games";
import { rentalPolicies } from "@/data/faqs";
import { serviceJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Yard Game Rental Packages | Sonoma County",
  description:
    "Weekend yard game rental packages in Sonoma County: Single Game pickup, 3-Game Bundle, and Full 6-Game Pack. Delivery within 20 miles of Downtown Santa Rosa.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <main>
      <JsonLd data={serviceJsonLd()} />
      <PackageEstimator standalone />
      <div className="wrap sections">
        <section className="columns split-section">
          <div>
            <h2 className="section-heading">What’s included</h2>
            <p className="lead">
              The 3-Game Bundle includes Wooden Cornhole, Giant Jenga and Giant Connect Four.
              The Full 6-Game Pack includes two of each game, so more guests can play at once.
            </p>
            <p className="lead">
              Want a different mix? Tell us which games you’d like in the notes.
            </p>
            <QuoteLink defaults={{ packageId: "custom" }} className="text-link">
              Request a custom quote
            </QuoteLink>
          </div>
          <div className="package-games">
            {games.map((game) => (
              <Link className="game-link" key={game.id} href={`/games#${game.id}`}>
                <div className="photo"><GameArt gameId={game.id} sizes="180px" /></div>
                <div>
                  <h3>{game.name}</h3>
                  <p>{game.specs.find((spec) => spec.label === "Included" || spec.label === "Build")?.value}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="columns split-section">
          <div>
            <h2 className="section-heading">Before you book</h2>
            <Link className="text-link" href="/faq">
              Full rental policy
            </Link>
          </div>
          <Questions items={rentalPolicies} openFirst />
        </section>
      </div>
    </main>
  );
}
