import type { Metadata } from "next";
import Link from "next/link";
import { GameLineup } from "@/components/GameLineup";
import { JsonLd } from "@/components/JsonLd";
import { LawnGallery } from "@/components/LawnGallery";
import { PackageEstimator } from "@/components/PackageEstimator";
import { ServiceArea } from "@/components/ServiceArea";
import { localBusinessJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={localBusinessJsonLd()} />
      <LawnGallery />
      <section className="wrap lineup" id="games">
        <div className="lineup-heading">
          <h2 className="section-heading">Meet the games</h2>
          <Link className="text-link" href="/games">
            Game details
          </Link>
        </div>
        <GameLineup />
      </section>
      <PackageEstimator />
      <ServiceArea />
    </main>
  );
}
