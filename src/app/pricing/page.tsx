import type { Metadata } from "next";
import Link from "next/link";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { globalDisclaimers } from "@/data/business";
import { pricingRows } from "@/data/treatments";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Fat Freezing Pricing Birmingham",
  description: "Guide pricing for fat freezing treatment areas in Birmingham.",
  path: "/pricing/",
  image: "/images/pricing-hero-consultation.jpg",
});

export default function PricingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing/" },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="Pricing"
          description="Simple guide pricing for fat freezing in Birmingham. Final plans are confirmed at consultation."
          imageSrc="/images/pricing-hero-consultation.jpg"
          imageAlt="Consultation with treatment plan and pricing discussion"
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="Call 0330 053 5015"
          secondaryHref="tel:03300535015"
        />

        <section className="section-space pt-2">
          <div className="card overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold">Treatment Area</th>
                  <th className="px-5 py-3 text-sm font-semibold">From</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row) => (
                  <tr key={row.area} className="border-t border-slate-200">
                    <td className="px-5 py-3 text-sm text-slate-700">{row.area}</td>
                    <td className="px-5 py-3 text-sm font-semibold text-slate-900">{row.fromPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-soft mt-5 p-6 text-sm leading-7 text-slate-700">
            <p>{globalDisclaimers.suitability}</p>
            <p className="mt-2">{globalDisclaimers.outcomes}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/book/" className="btn-primary">Book Consultation</Link>
            <a href="tel:03300535015" className="btn-secondary">Call 0330 053 5015</a>
          </div>
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title="Need a personalised quote?"
          body="Book a consultation and we will confirm suitability, area plan, and expected session pathway."
          imageSrc="/images/cta-pricing-support.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
