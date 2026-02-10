import { trustStripItems } from "@/data/business";

export function TrustBand() {
  return (
    <section className="pb-4 pt-6">
      <div className="flex flex-wrap gap-2">
        {trustStripItems.map((item) => (
          <p key={item} className="trust-pill">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal-500" />
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}
