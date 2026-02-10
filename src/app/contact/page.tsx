import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/data/business";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Contact Fat Freezing Birmingham",
  description: "Contact our Birmingham clinic by phone or enquiry form.",
  path: "/contact/",
  image: "/images/contact-hero-frontdesk.jpg",
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="Contact"
          description="Speak with our Birmingham team or send an enquiry and we will get back to you."
          imageSrc="/images/contact-hero-frontdesk.jpg"
          imageAlt="Modern clinic reception area in Birmingham"
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="Call 0330 053 5015"
          secondaryHref={siteConfig.phoneHref}
        />

        <section className="section-space pt-2">
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              <div className="card p-6">
                <h2 className="text-2xl font-semibold text-slate-900">Clinic Address</h2>
                <p className="mt-3 text-base leading-7">{siteConfig.addressLine}</p>
                <p className="mt-3 text-sm text-slate-600">Appointments are consultation-led and pre-booked.</p>
              </div>

              <div className="card p-6">
                <h3 className="text-xl font-semibold text-slate-900">Phone</h3>
                <a href={siteConfig.phoneHref} className="btn-secondary mt-4">
                  Call {siteConfig.phone}
                </a>
              </div>

              <div className="card overflow-hidden">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/location-map-placeholder.jpg"
                    alt="Map location for 1 Colmore Row Birmingham"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-slate-200 px-5 py-4 text-sm">
                  <a href="https://maps.google.com/?q=1+Colmore+Row+Birmingham+B3+2BJ" className="btn-tertiary" target="_blank" rel="noreferrer">
                    Open in Google Maps <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <EnquiryForm />
            </div>
          </div>
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title="Prefer to book directly?"
          body="If you already know the area you want to discuss, use the booking form and our team will confirm next steps."
          imageSrc="/images/cta-booking-gradient.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
