import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/forms/BookingForm";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { globalDisclaimers, siteConfig } from "@/data/business";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Book Consultation | Fat Freezing Birmingham",
  description: "Book a fat freezing consultation in Birmingham with a consultation-first, safety-led process.",
  path: "/book/",
  image: "/images/book-hero-consultation.jpg",
});

export default function BookPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Book Consultation", path: "/book/" },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="Book Consultation"
          description="Tell us your preferred area and time. We will contact you to confirm your consultation and next steps."
          imageSrc="/images/book-hero-consultation.jpg"
          imageAlt="Clinician and patient discussing treatment plan"
          primaryLabel="Call 0330 053 5015"
          primaryHref={siteConfig.phoneHref}
          secondaryLabel="View Pricing"
          secondaryHref="/pricing/"
        />

        <section className="section-space pt-2">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-6">
              <div className="card-soft p-6 sm:p-8">
                <SectionHeading title="What Happens Next" />
                <ol className="mt-5 space-y-3 text-base leading-7 text-slate-700">
                  <li><strong className="text-slate-900">1.</strong> Submit your booking request form.</li>
                  <li><strong className="text-slate-900">2.</strong> Our team contacts you to confirm your consultation slot.</li>
                  <li><strong className="text-slate-900">3.</strong> Consultation includes suitability and treatment area assessment.</li>
                  <li><strong className="text-slate-900">4.</strong> If suitable, we explain plan options and pricing clearly.</li>
                </ol>
              </div>

              <div className="card p-6">
                <h2 className="text-2xl font-semibold text-slate-900">Trust Signals</h2>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
                  <li>• Birmingham city-centre clinic at {siteConfig.addressLine}</li>
                  <li>• Consultation-first approach before recommendations</li>
                  <li>• Transparent from-pricing and realistic timelines</li>
                  <li>• Safety and contraindication checks for each client</li>
                </ul>
              </div>

              <div className="card overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/book-trust-clinic.jpg"
                    alt="Clean modern medical clinic interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="card p-6 text-sm leading-7 text-slate-700">
                <p>{globalDisclaimers.medical}</p>
                <p className="mt-2">{globalDisclaimers.suitability}</p>
                <p className="mt-2">{globalDisclaimers.outcomes}</p>
              </div>
            </div>

            <div>
              <BookingForm />
            </div>
          </div>
        </section>

        <section className="section-space pt-2">
          <div className="card-soft p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-slate-900">Need help before booking?</h2>
            <p className="mt-3 text-base leading-8 text-slate-700">
              If you are unsure about treatment area or suitability, call our team and we can guide you before you submit your request.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={siteConfig.phoneHref} className="btn-secondary">Call {siteConfig.phone}</a>
              <Link href="/faqs/" className="btn-tertiary">Read FAQs <span aria-hidden>→</span></Link>
            </div>
          </div>
        </section>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
