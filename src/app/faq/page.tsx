import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { QuoteButton } from "@/components/QuoteProvider";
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
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={faqPageJsonLd()} />
      <p className="text-sm uppercase tracking-[0.18em] text-oak">Policy</p>
      <h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">
        FAQ and rental policy
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Deposit, weather, delivery radius, pickup, and cancellation — the rules
        that apply to every weekend rental.
      </p>
      <div className="mt-10 grid gap-4">
        {faqs.map((item) => (
          <article key={item.question} className="rounded-2xl border border-line bg-cream p-5">
            <h2 className="font-serif text-2xl text-forest">{item.question}</h2>
            <p className="mt-2 leading-7 text-muted">{item.answer}</p>
          </article>
        ))}
      </div>
      <div className="mt-10">
        <QuoteButton className="rounded-full bg-forest px-5 py-3 text-sm font-semibold text-linen">
          Request a date
        </QuoteButton>
      </div>
    </main>
  );
}
