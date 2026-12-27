import type { FaqItem } from "@/data/faqs";

export function Questions({ items }: { items: FaqItem[] }) {
  return (
    <div className="questions">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
