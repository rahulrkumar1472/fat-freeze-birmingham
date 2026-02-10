import type { FaqItem } from "@/data/business";

type FaqAccordionProps = {
  items: readonly FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="card open:border-sky-200 open:bg-sky-50/40">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-left text-base font-semibold text-slate-900">
            <span>{item.question}</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-200 text-sky-700">+</span>
          </summary>
          <p className="border-t border-slate-200 px-5 py-4 text-sm leading-7 text-slate-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
