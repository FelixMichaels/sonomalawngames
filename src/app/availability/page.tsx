import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { games } from "@/config/games";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Check availability",
  description: "Choose a Friday, Saturday, or Sunday and request a weekend rental in Sonoma County. We’ll reply by email with availability.",
  alternates: { canonical: "/availability" },
};

export default function AvailabilityPage() {
  return (
    <main className="availability" id="availability">
      <Suspense fallback={<div className="wrap page-intro min-h-[70vh]" role="status">Loading calendar…</div>}>
        <QuoteForm games={games.map(({ id, name }) => ({ id, name }))} />
      </Suspense>
      <Image
        src="/images/sonoma.jpg"
        width={2172}
        height={724}
        alt=""
        loading="eager"
        sizes="100vw"
        className="county-print"
      />
    </main>
  );
}
