import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Questions } from "@/components/Questions";
import { site } from "@/config/site";
import { faqs } from "@/data/faqs";
import { faqPageJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Rental Policy and FAQ",
  description:
    "Yard game rental policy for Santa Rosa: damage deposit, rain rescheduling, 20-mile Sonoma County delivery, curbside pickup, and cancellation.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main className="wrap sections">
      <JsonLd data={faqPageJsonLd()} />
      <div className="columns split-section">
        <header>
          <h1 className="page-heading">Rental FAQ</h1>
          <p className="lead">Have a question about your event?</p>
          <a href={`mailto:${site.email}`} className="text-link">{site.email}</a>
        </header>
        <Questions items={faqs} />
      </div>
    </main>
  );
}
