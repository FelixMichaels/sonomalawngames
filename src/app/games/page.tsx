import type { Metadata } from "next";
import Link from "next/link";
import { GameArt } from "@/components/GameArt";
import { QuoteLink } from "@/components/QuoteLink";
import { DepositLink } from "@/components/RentalCost";
import { games } from "@/config/games";
import { dueAtBooking, formatUsd, pricing } from "@/config/pricing";
import styles from "./games.module.css";

export const metadata: Metadata = {
  title: "Cornhole, Giant Jenga and Giant Connect Four Rentals | Santa Rosa",
  description:
    "Find the right fit for your event with play space and equipment details for wooden cornhole, Giant Jenga and Giant Connect Four rentals in Santa Rosa.",
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  const singlePrice = pricing.packages.single.pickup;
  return (
    <main className="wrap">
      <header className="page-intro">
        <h1 className="page-heading">Our games</h1>
        <p className="lead">
          Rent any one game for {formatUsd(singlePrice)} per weekend with Santa Rosa pickup.
          At booking confirmation, the total due is {formatUsd(dueAtBooking(singlePrice))}, including a <DepositLink />.
        </p>
        <Link className="text-link mt-3" href="/packages">Compare bundles</Link>
      </header>
      {games.map((game) => (
        <article className={`columns ${styles.game}`} key={game.id} id={game.id}>
          <div className={`photo ${styles.picture}`}>
            <GameArt gameId={game.id} eager={game.id === "cornhole"} sizes="(max-width: 820px) 125vw, (min-width: 1500px) 1100px, 78vw" />
          </div>
          <div className={styles.details}>
            <h2 className="section-heading">{game.name}</h2>
            <p>{game.short}</p>
            <dl>
              {game.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.actions}>
              <QuoteLink
                className="button"
                defaults={{ packageId: "single", game: game.id }}
              >
                Request this game
              </QuoteLink>
              <Link href={`/play/${game.id}`} className="text-link">
                How to play
              </Link>
            </div>
          </div>
        </article>
      ))}
    </main>
  );
}
