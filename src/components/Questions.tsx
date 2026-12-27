import type { FaqItem } from "@/data/faqs";

export function Questions({ items, openFirst = false }: { items: FaqItem[]; openFirst?: boolean }) {
  return (
    <div className="questions">
      {items.map(({ id, question, answer }, index) => (
        <details key={question} id={id} open={openFirst && index === 0}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
