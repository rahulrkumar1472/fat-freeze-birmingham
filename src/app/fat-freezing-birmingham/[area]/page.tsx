import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAreaBySlug, treatmentAreas } from "@/data/treatments";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFaqSchema, getMedicalProcedureSchema } from "@/lib/schema";

type AreaPageProps = {
  params: Promise<{ area: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return treatmentAreas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { area } = await params;
  const found = getAreaBySlug(area);

  if (!found) {
    return buildMetadata({
      title: "Area Not Found | Fat Freezing Birmingham",
      description: "This treatment area page could not be found.",
      path: `/fat-freezing-birmingham/${area}/`,
    });
  }

  return buildMetadata({
    title: `${found.pageTitle} | Fat Freezing Birmingham`,
    description: `${found.navLabel} cryolipolysis in Birmingham with consultation-led planning and transparent pricing guidance.`,
    path: `/fat-freezing-birmingham/${found.slug}/`,
    image: found.heroImage,
  });
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { area } = await params;
  const found = getAreaBySlug(area);

  if (!found) {
    notFound();
  }

  const faqSchema = getFaqSchema(found.faqs);
  const medicalSchema = getMedicalProcedureSchema({
    name: `${found.navLabel} Fat Freezing`,
    description: found.whatItDoes,
    path: `/fat-freezing-birmingham/${found.slug}/`,
    bodyLocation: found.navLabel,
  });
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Fat Freezing", path: "/fat-freezing-birmingham/" },
    { name: found.navLabel, path: `/fat-freezing-birmingham/${found.slug}/` },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title={found.pageTitle}
          description={found.cardBlurb}
          imageSrc={found.heroImage}
          imageAlt={found.heroAlt}
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="View Pricing"
          secondaryHref="/pricing/"
        />

        <section className="section-space pt-2">
          <SectionHeading title="What Fat Freezing Does for This Area" />
          <div className="card mt-6 p-6 sm:p-8">
            <p className="text-base leading-8 text-slate-700">{found.whatItDoes}</p>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="Who This Area Is Suitable For" />
          <div className="card mt-6 p-6 sm:p-8">
            <ul className="space-y-3 text-base leading-7 text-slate-700">
              {found.suitableFor.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="What to Expect" />
          <div className="card mt-6 p-6 sm:p-8">
            <ul className="space-y-3 text-base leading-7 text-slate-700">
              {found.whatToExpect.map((step) => (
                <li key={step}>• {step}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="Typical Sessions and Timeline" />
          <div className="card mt-6 p-6 sm:p-8">
            <p className="text-base leading-8 text-slate-700">{found.timeline}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/pricing/" className="btn-secondary">View Pricing</Link>
              <Link href="/book/" className="btn-primary">Book Consultation</Link>
            </div>
          </div>
        </section>

        <section className="section-space pt-2">
          <SectionHeading title="FAQs" />
          <div className="mt-6">
            <FaqAccordion items={found.faqs} />
          </div>
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title={`Book a ${found.navLabel} consultation`}
          body="We will review suitability, explain realistic outcomes, and confirm pricing before any treatment plan is agreed."
          imageSrc="/images/cta-booking-gradient.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
