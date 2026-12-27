import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Questions } from "@/components/Questions";
import { dueAtBooking, formatUsd, listedPackages, pricing } from "@/config/pricing";
import { site } from "@/config/site";
import { faqs } from "@/data/faqs";
import { faqPageJsonLd } from "@/lib/schema";
import styles from "./faq.module.css";

const deposit = formatUsd(pricing.damageDeposit);
const gameCounts = { single: "1 game", bundle: "3 games", full: "6 games" };

export const metadata: Metadata = {
  title: "Rental Policy and FAQ",
  description: `Compare weekend rental prices and totals due at booking, including the ${deposit} refundable damage deposit. Find pickup, delivery, rain and cancellation policies.`,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main className="wrap sections">
      <JsonLd data={faqPageJsonLd()} />
      <div className="columns split-section">
        <header className={styles.overview}>
          <h1 className="page-heading">Rental FAQ</h1>
          <p className="lead">
            When you confirm a booking, we collect the rental fee plus a{" "}
            <strong>{deposit} refundable damage deposit</strong>.
            We refund the {deposit} in full within 24 hours of Sunday evening return,
            once the games come back complete and undamaged.
            Requesting a quote costs nothing and collects nothing.
          </p>
          <table className={styles.holds}>
            <caption className="sr-only">
              Weekend prices and total due at booking, including the {deposit} refundable deposit
            </caption>
            <thead>
              <tr>
                <th scope="col">Package</th>
                <th scope="col">Rental</th>
                <th scope="col">Due at booking</th>
              </tr>
            </thead>
            <tbody>
              {listedPackages().map((pack) =>
                (["pickup", "delivery"] as const).map((method) => {
                  const price = pack[method];
                  if (price === null) return null;
                  return (
                    <tr key={pack.id + method}>
                      <th scope="row">
                        {gameCounts[pack.id]} <span>· {method === "pickup" ? "Pickup" : "Delivered"}</span>
                      </th>
                      <td>{formatUsd(price)}</td>
                      <td>{formatUsd(dueAtBooking(price))}</td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
          <p className={styles.dueNote}>Due at booking includes the {deposit} refundable deposit.</p>
          <a href={`mailto:${site.email}`} className="text-link">{site.email}</a>
        </header>
        <Questions items={faqs} openFirst />
      </div>
    </main>
  );
}
