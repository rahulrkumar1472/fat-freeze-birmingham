import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustBand } from "@/components/ui/TrustBand";
import { globalDisclaimers, homeFaqPreview, siteConfig } from "@/data/business";
import { pricingRows, treatmentAreaCards } from "@/data/treatments";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Fat Freezing (Cryolipolysis) in Birmingham",
  description:
    "Non-surgical fat freezing in Birmingham with consultation-led planning, transparent pricing, and safety-first care.",
  path: "/",
  image: "/images/home-hero-clinician.jpg",
});

export default function HomePage() {
  const breadcrumbSchema = getBreadcrumbSchema([{ name: "Home", path: "/" }]);
  const faqSchema = getFaqSchema(homeFaqPreview);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="Fat Freezing (Cryolipolysis) in Birmingham"
          description="Non-surgical cooling treatment for stubborn fat pockets, delivered with consultation-first planning and clear expectations."
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="How Fat Freezing Works"
          secondaryHref="#how-fat-freezing-works"
          imageSrc="/images/home-hero-clinician.jpg"
          imageAlt="Clinician consulting a patient in a bright Birmingham clinic"
        />

        <TrustBand />

        <section className="section-space pt-4">
          <SectionHeading title="What Fat Freezing Is" />
          <div className="card mt-6 p-6 sm:p-8">
            <p className="text-base leading-8 text-slate-700">
              Fat freezing is a non-surgical body contouring treatment that uses controlled cooling to target selected fat cells in specific areas.
              It is designed for people who are close to their usual weight but want help with stubborn pockets that can be hard to shift.
              Every plan starts with a consultation, where we check suitability, discuss goals, and explain limits of treatment in plain language.
              We do not make guaranteed claims, and results vary from person to person.
            </p>
          </div>
        </section>

        <section id="how-fat-freezing-works" className="section-space pt-2">
          <SectionHeading title="How Fat Freezing Works" intro="A simple five-stage journey." />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="card p-6 sm:p-8">
              <ul className="space-y-4 text-base leading-7 text-slate-700">
                <li><strong className="text-slate-900">Consultation:</strong> We review goals, medical background, and suitability.</li>
                <li><strong className="text-slate-900">Area assessment:</strong> We assess the area and explain realistic outcomes.</li>
                <li><strong className="text-slate-900">Controlled cooling:</strong> The treatment applicator cools the selected zone.</li>
                <li><strong className="text-slate-900">Natural reduction:</strong> The body gradually processes targeted fat cells.</li>
                <li><strong className="text-slate-900">Review:</strong> We check progress and discuss whether further sessions are suitable.</li>
              </ul>
            </div>
            <div className="card relative overflow-hidden">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/diagram-cryolipolysis-steps.svg"
                  alt="Diagram showing the five steps of cryolipolysis treatment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="Treatment Areas" intro="Choose an area to see what to expect and guide pricing." />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {treatmentAreaCards.map((card) => (
              <article key={card.href} className="card overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image src={card.image} alt={card.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{card.blurb}</p>
                  <Link href={card.href} className="btn-tertiary mt-4">
                    View area details <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="Pricing Snapshot" />
          <div className="card mt-6 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold">Area</th>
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
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
              <p className="text-sm text-slate-700">
                Guide pricing only. Final recommendations are confirmed after consultation and suitability checks.
              </p>
              <Link href="/pricing/" className="btn-primary mt-3">
                View Pricing
              </Link>
            </div>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="FAQs" intro="Quick answers before you book." />
          <div className="mt-6">
            <FaqAccordion items={homeFaqPreview} />
          </div>
          <Link href="/faqs/" className="btn-secondary mt-5">
            View All FAQs
          </Link>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="Trust & Reassurance" />
          <div className="card-soft mt-6 p-6 sm:p-8">
            <ul className="grid gap-3 text-base leading-7 text-slate-700 md:grid-cols-2">
              <li><strong className="text-slate-900">Birmingham location:</strong> {siteConfig.addressLine}</li>
              <li><strong className="text-slate-900">Consultation-led:</strong> We assess suitability before making recommendations.</li>
              <li><strong className="text-slate-900">Transparent pricing:</strong> Clear &quot;from&quot; pricing with personalised plans.</li>
              <li><strong className="text-slate-900">Safety-first:</strong> Contraindications and aftercare are explained clearly.</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-600">{globalDisclaimers.outcomes}</p>
          </div>
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title="Book your consultation"
          body="If you are exploring fat freezing in Birmingham, we can guide you through suitability, pricing, and realistic treatment planning."
          imageSrc="/images/cta-booking-gradient.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
