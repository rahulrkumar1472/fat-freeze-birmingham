import { siteConfig } from "@/data/business";
import { absoluteUrl } from "@/lib/seo";

type FaqEntry = {
  question: string;
  answer: string;
};

type BreadcrumbItem = {
  name: string;
  path: string;
};

type MedicalProcedureInput = {
  name: string;
  description: string;
  path: string;
  bodyLocation?: string;
};

type ArticleSchemaInput = {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
};

export function getClinicSchemaGraph() {
  const organizationId = `${siteConfig.siteUrl}#organization`;
  const clinicId = `${siteConfig.siteUrl}#medical-clinic`;
  const websiteId = `${siteConfig.siteUrl}#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        inLanguage: "en-GB",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "LocalBusiness",
        "@id": organizationId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.siteUrl,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.coordinates.latitude,
          longitude: siteConfig.coordinates.longitude,
        },
        openingHours: siteConfig.openingHours,
        areaServed: ["Birmingham"],
      },
      {
        "@type": "MedicalClinic",
        "@id": clinicId,
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        parentOrganization: { "@id": organizationId },
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },
        medicalSpecialty: ["Aesthetic Medicine", "Body contouring"],
      },
    ],
  };
}

export function getFaqSchema(faqs: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getMedicalProcedureSchema({ name, description, path, bodyLocation }: MedicalProcedureInput) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    description,
    url: absoluteUrl(path),
    bodyLocation: bodyLocation ?? "Subcutaneous fat",
    procedureType: "Non-surgical cryolipolysis",
    availableAtOrFrom: {
      "@type": "MedicalClinic",
      name: siteConfig.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.streetAddress,
        addressLocality: siteConfig.address.addressLocality,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.addressCountry,
      },
      telephone: siteConfig.phone,
    },
  };
}

export function getArticleSchema({ title, description, path, datePublished, dateModified, image }: ArticleSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: absoluteUrl(path),
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/favicon.ico"),
      },
    },
    image: image ? absoluteUrl(image) : absoluteUrl("/images/home-hero-clinician.jpg"),
    about: ["Fat Freezing", "Cryolipolysis", "Birmingham"],
  };
}
