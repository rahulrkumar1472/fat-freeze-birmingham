import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/data/business";
import { getClinicSchemaGraph } from "@/lib/schema";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Fat Freezing Birmingham | Cryolipolysis Consultation",
    template: "%s",
  },
  description:
    "Consultation-led fat freezing (cryolipolysis) in Birmingham. Clear guidance, transparent pricing, and safety-first treatment planning.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Fat Freezing Birmingham | Cryolipolysis Consultation",
    description:
      "Consultation-led fat freezing in Birmingham with transparent pricing and safety-first planning.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/home-hero-clinician.jpg",
        width: 1800,
        height: 1200,
        alt: "Fat Freezing Birmingham clinic consultation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fat Freezing Birmingham",
    description: "Consultation-led cryolipolysis care in Birmingham.",
    images: ["/images/home-hero-clinician.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const clinicSchemaGraph = getClinicSchemaGraph();

  return (
    <html lang="en-GB">
      <body className={`${plusJakartaSans.variable} bg-slate-50 text-slate-900 antialiased`}>
        <SiteHeader />
        <main className="pb-24 md:pb-10">{children}</main>
        <SiteFooter />
        <MobileStickyBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchemaGraph) }} />
      </body>
    </html>
  );
}
