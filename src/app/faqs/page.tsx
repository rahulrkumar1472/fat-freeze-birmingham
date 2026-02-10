import type { Metadata } from "next";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { faqItems } from "@/data/business";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Fat Freezing FAQs Birmingham",
  description: "Common questions about cryolipolysis, suitability, sessions, and aftercare.",
  path: "/faqs/",
  image: "/images/faqs-hero-clinic.jpg",
});

export default function FaqPage() {
  const faqSchema = getFaqSchema(faqItems);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs/" },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="FAQs"
          description="Short, practical answers about fat freezing in Birmingham to help you decide your next step."
          imageSrc="/images/faqs-hero-clinic.jpg"
          imageAlt="Clinician answering patient questions"
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="Call 0330 053 5015"
          secondaryHref="tel:03300535015"
        />

        <section className="section-space pt-2">
          <FaqAccordion items={faqItems} />
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title="Still have questions?"
          body="Book a consultation for personal suitability advice and a clear treatment plan based on your goals."
          imageSrc="/images/cta-faq-support.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
