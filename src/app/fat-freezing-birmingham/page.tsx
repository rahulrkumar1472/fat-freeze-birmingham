import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { treatmentAreaCards } from "@/data/treatments";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getMedicalProcedureSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Fat Freezing Birmingham | How Cryolipolysis Works",
  description:
    "Learn how fat freezing works, what to expect, and which Birmingham treatment areas we offer.",
  path: "/fat-freezing-birmingham/",
  image: "/images/treatment-hero-device.jpg",
});

export default function MainTreatmentPage() {
  const procedureSchema = getMedicalProcedureSchema({
    name: "Fat Freezing (Cryolipolysis) in Birmingham",
    description:
      "Non-surgical cryolipolysis using controlled cooling to support contouring of selected fat areas, following suitability screening.",
    path: "/fat-freezing-birmingham/",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Fat Freezing", path: "/fat-freezing-birmingham/" },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="Fat Freezing in Birmingham"
          description="A clear guide to cryolipolysis, what it can and cannot do, and how treatment planning works at our Birmingham clinic."
          imageSrc="/images/treatment-hero-device.jpg"
          imageAlt="Cryolipolysis device setup in a clinical environment"
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="View Pricing"
          secondaryHref="/pricing/"
        />

        <section className="section-space pt-2">
          <SectionHeading title="How Cryolipolysis Works" intro="Cryolipolysis uses controlled cooling to target selected fat cells in a non-surgical setting." />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="card p-6 sm:p-8">
              <p className="text-base leading-8 text-slate-700">
                Treatment starts with consultation and area assessment. During treatment, a cooling applicator is placed on the selected area.
                Over time, the body naturally processes targeted fat cells. We monitor progress at review and decide whether further sessions are suitable.
                This is a contouring treatment, not a weight-loss treatment, and results vary.
              </p>
            </div>
            <div className="card relative overflow-hidden">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/diagram-cooling-process.svg"
                  alt="Diagram showing cooling and review stages of cryolipolysis"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="What Fat Freezing Can and Cannot Do" />
          <div className="card mt-6 p-6 sm:p-8">
            <ul className="grid gap-3 text-base leading-7 text-slate-700 md:grid-cols-2">
              <li><strong className="text-slate-900">Can do:</strong> Support contour change in selected localised areas.</li>
              <li><strong className="text-slate-900">Can do:</strong> Offer a non-surgical option for suitable clients.</li>
              <li><strong className="text-slate-900">Cannot do:</strong> Guarantee outcomes or replace weight-loss treatment.</li>
              <li><strong className="text-slate-900">Cannot do:</strong> Suit every person without consultation checks.</li>
            </ul>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="Treatment Areas" intro="Explore the area-specific pages for detailed expectations." />
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {treatmentAreaCards.map((card) => (
              <article key={card.href} className="card overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image src={card.image} alt={card.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-7">{card.blurb}</p>
                  <Link href={card.href} className="btn-tertiary mt-3">
                    View area page <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="What to Expect" />
          <div className="card mt-6 p-6 sm:p-8">
            <ol className="space-y-3 text-base leading-7 text-slate-700">
              <li><strong className="text-slate-900">1. Consultation:</strong> Goals, suitability, and contraindication review.</li>
              <li><strong className="text-slate-900">2. Treatment day:</strong> Controlled cooling of selected area(s).</li>
              <li><strong className="text-slate-900">3. Aftercare:</strong> Clear guidance on expected short-term effects.</li>
              <li><strong className="text-slate-900">4. Review:</strong> Progress check and discussion of next steps.</li>
            </ol>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/pricing/" className="btn-secondary">View Pricing</Link>
              <Link href="/book/" className="btn-primary">Book Consultation</Link>
            </div>
          </div>
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title="Ready to discuss your options?"
          body="Book a consultation for personalised advice on suitability, area planning, and treatment timelines."
          imageSrc="/images/cta-consultation-room.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
