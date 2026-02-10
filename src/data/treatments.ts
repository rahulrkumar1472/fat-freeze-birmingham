import type { FaqItem } from "@/data/business";

export type AreaSlug =
  | "abdomen"
  | "love-handles"
  | "inner-thighs"
  | "outer-thighs"
  | "upper-arms"
  | "bra-back-fat";

export type TreatmentArea = {
  slug: AreaSlug;
  navLabel: string;
  pageTitle: string;
  cardBlurb: string;
  heroImage: string;
  heroAlt: string;
  whatItDoes: string;
  suitableFor: string[];
  whatToExpect: string[];
  timeline: string;
  fromPrice: string;
  faqs: FaqItem[];
};

export const treatmentAreas: readonly TreatmentArea[] = [
  {
    slug: "abdomen",
    navLabel: "Abdomen",
    pageTitle: "Abdomen Fat Freezing in Birmingham",
    cardBlurb: "Target lower-abdomen fullness with consultation-led contour planning.",
    heroImage: "/images/area-abdomen.jpg",
    heroAlt: "Clinician discussing abdomen treatment plan in a modern clinic",
    whatItDoes:
      "Abdomen fat freezing is used to reduce stubborn pinchable fat around the midsection. The treatment is non-surgical and planned after a consultation that checks your goals, skin quality, and suitability. It is designed for contouring rather than weight loss, and outcomes vary by person.",
    suitableFor: [
      "Adults with localised abdominal fat and realistic goals",
      "People near a stable weight who want contour support",
      "Clients comfortable with gradual, not immediate, changes",
      "People cleared after suitability and contraindication checks",
    ],
    whatToExpect: [
      "Consultation with area assessment and treatment planning",
      "Applicator placement with controlled cooling and gentle pressure",
      "A short post-treatment massage and aftercare guidance",
      "Review appointment to monitor progress and discuss next steps",
    ],
    timeline:
      "Some clients choose one session, while others choose additional sessions depending on contour goals. Progress is usually reviewed over several weeks, and timelines vary.",
    fromPrice: "£149",
    faqs: [
      {
        question: "Can abdomen fat freezing replace exercise?",
        answer: "No. It supports contouring in selected areas and does not replace exercise or broader health care.",
      },
      {
        question: "Will I lose weight from one session?",
        answer: "This treatment is not a weight-loss method. The focus is local contouring and results vary.",
      },
      {
        question: "How many abdomen sessions are common?",
        answer: "Many plans start with one session, with further sessions considered at review if appropriate.",
      },
      {
        question: "Can I return to work the same day?",
        answer: "Most clients return to normal routine quickly, depending on personal comfort.",
      },
      {
        question: "Where can I check cost?",
        answer: "You can view guide pricing on the pricing page and confirm your exact plan at consultation.",
      },
    ],
  },
  {
    slug: "love-handles",
    navLabel: "Love Handles (Flanks)",
    pageTitle: "Love Handles Fat Freezing in Birmingham",
    cardBlurb: "Refine flank contour with a measured, consultation-first approach.",
    heroImage: "/images/area-flanks.jpg",
    heroAlt: "Consultation for flank and love handle cryolipolysis planning",
    whatItDoes:
      "Flank fat freezing is designed for stubborn side-waist fat that can remain despite regular routines. Controlled cooling is used to support contour change in the area. It is non-surgical and planned after suitability checks. Results vary and are assessed gradually over time.",
    suitableFor: [
      "Adults with pinchable flank fat and stable habits",
      "People seeking contour refinement at the waistline",
      "Clients who prefer a non-surgical option",
      "People with realistic expectations and suitability clearance",
    ],
    whatToExpect: [
      "Consultation with area mapping and treatment suitability checks",
      "Cooling session with pressure sensation at the start",
      "Aftercare guidance and lifestyle support recommendations",
      "Review to assess whether further sessions are suitable",
    ],
    timeline:
      "Some clients notice early contour changes before review, while others need more time. Session numbers depend on baseline profile and treatment goals.",
    fromPrice: "£149",
    faqs: [
      {
        question: "Are flanks and love handles the same area?",
        answer: "They usually refer to the side-waist region. Your clinician will define your treatment zone at consultation.",
      },
      {
        question: "Is one side treated differently?",
        answer: "Planning aims for balance, but recommendations are tailored to your individual body profile.",
      },
      {
        question: "How long does tenderness last?",
        answer: "Temporary tenderness can occur and duration varies by person.",
      },
      {
        question: "Can I treat abdomen and flanks together?",
        answer: "In some cases, yes. Combined plans are discussed during consultation.",
      },
      {
        question: "Where do I book this area?",
        answer: "Use the booking page and choose Love Handles (Flanks) as your preferred area.",
      },
    ],
  },
  {
    slug: "inner-thighs",
    navLabel: "Inner Thighs",
    pageTitle: "Inner Thigh Fat Freezing in Birmingham",
    cardBlurb: "Address inner-thigh pockets with conservative treatment planning.",
    heroImage: "/images/area-inner-thighs.jpg",
    heroAlt: "Medical consultation for inner thigh fat freezing treatment",
    whatItDoes:
      "Inner thigh fat freezing supports contouring for selected clients with localised fat in this area. Planning focuses on comfort, symmetry, and realistic goals. The treatment is non-surgical and based on consultation findings. Results are gradual and vary.",
    suitableFor: [
      "Adults with localised inner-thigh fullness",
      "Clients seeking contour support rather than scale weight change",
      "People who understand that outcomes are gradual",
      "Individuals suitable after consultation and screening",
    ],
    whatToExpect: [
      "Consultation and skin/fat assessment for this area",
      "Cooling session with close monitoring of comfort",
      "Aftercare instructions tailored to daily movement",
      "Follow-up review to assess contour progress",
    ],
    timeline:
      "Inner thigh plans may involve one or more sessions depending on starting profile and goals. Progress is reviewed over several weeks.",
    fromPrice: "£149",
    faqs: [
      {
        question: "Can inner thigh treatment improve skin texture?",
        answer: "The treatment targets fat cells. Skin response varies and no texture outcome is guaranteed.",
      },
      {
        question: "Is walking okay after treatment?",
        answer: "Most clients return to normal movement quickly, following individual aftercare advice.",
      },
      {
        question: "Do both inner thighs need treatment?",
        answer: "Many clients choose bilateral planning, but this is decided at consultation.",
      },
      {
        question: "When is review recommended?",
        answer: "Review timing is set by your clinician and depends on your treatment plan.",
      },
      {
        question: "How do I get a quote?",
        answer: "Use the pricing page for guide rates and consultation for a personalised quote.",
      },
    ],
  },
  {
    slug: "outer-thighs",
    navLabel: "Outer Thighs",
    pageTitle: "Outer Thigh Fat Freezing in Birmingham",
    cardBlurb: "Contour-focused planning for outer-thigh shape goals.",
    heroImage: "/images/area-outer-thighs.jpg",
    heroAlt: "Clinician discussing outer thigh cryolipolysis options",
    whatItDoes:
      "Outer thigh fat freezing is used to target localised fat in the side-thigh region. It is a non-surgical contour treatment and starts with consultation-led assessment. Recommendations are personalised, and final outcomes vary by person.",
    suitableFor: [
      "Adults with localised outer-thigh fat",
      "Clients looking for non-surgical contour support",
      "People with realistic expectations and stable routines",
      "Those suitable after consultation checks",
    ],
    whatToExpect: [
      "Consultation to assess goals and area profile",
      "Structured cooling treatment with clinician monitoring",
      "Aftercare and guidance on expected short-term effects",
      "Planned review for progress and next-step decisions",
    ],
    timeline:
      "Session count and timing depend on your baseline and contour objective. Changes are typically reviewed over weeks rather than days.",
    fromPrice: "£149",
    faqs: [
      {
        question: "Is outer thigh treatment the same as inner thigh treatment?",
        answer: "They are different zones and may need different planning.",
      },
      {
        question: "Can this help with body asymmetry?",
        answer: "Treatment can support contour balance, but perfect symmetry is not guaranteed.",
      },
      {
        question: "Will I need repeat sessions?",
        answer: "Some clients choose repeat sessions based on review and goals.",
      },
      {
        question: "Are there temporary side effects?",
        answer: "Temporary numbness, redness, or tenderness can occur and are explained before treatment.",
      },
      {
        question: "How do I book this area?",
        answer: "Use the booking form and select Outer Thighs.",
      },
    ],
  },
  {
    slug: "upper-arms",
    navLabel: "Upper Arms",
    pageTitle: "Upper Arm Fat Freezing in Birmingham",
    cardBlurb: "A non-surgical option for selected upper-arm contour goals.",
    heroImage: "/images/area-upper-arms.jpg",
    heroAlt: "Upper arm contour consultation with clinician",
    whatItDoes:
      "Upper arm fat freezing can be considered for localised fat in the upper arm area. It is consultation-led and non-surgical, with conservative expectations discussed in advance. The goal is contour support, not weight loss, and outcomes vary.",
    suitableFor: [
      "Adults with localised upper-arm fat concerns",
      "Clients wanting a non-surgical approach",
      "People with realistic expectations about gradual results",
      "Those approved after suitability screening",
    ],
    whatToExpect: [
      "Consultation and treatment suitability checks",
      "Targeted cooling session on selected arm areas",
      "Aftercare guidance for comfort and routine activity",
      "Review visit for progress check and next steps",
    ],
    timeline:
      "Some clients complete one session while others plan additional sessions. Review timings are personalised and based on response.",
    fromPrice: "£129",
    faqs: [
      {
        question: "Is upper arm fat freezing suitable for everyone?",
        answer: "No. Suitability depends on anatomy, goals, and medical screening.",
      },
      {
        question: "Can I treat both arms in one visit?",
        answer: "This may be possible depending on your treatment plan and suitability.",
      },
      {
        question: "Will I feel sore after treatment?",
        answer: "Mild temporary tenderness can occur, with variation between individuals.",
      },
      {
        question: "How soon can I exercise arms again?",
        answer: "Follow your clinician's aftercare advice based on your session.",
      },
      {
        question: "Where is treatment provided?",
        answer: "All consultations and sessions are at 1 Colmore Row, Birmingham B3 2BJ.",
      },
    ],
  },
  {
    slug: "bra-back-fat",
    navLabel: "Bra / Back Fat",
    pageTitle: "Bra / Back Fat Freezing in Birmingham",
    cardBlurb: "Focused contour support for bra-line and upper-back areas.",
    heroImage: "/images/area-bra-back-fat.jpg",
    heroAlt: "Bra line contour treatment planning in clinic",
    whatItDoes:
      "Bra-line and upper-back fat freezing is planned for clients with localised fullness in this area. The treatment uses controlled cooling in a non-surgical setting. Consultation confirms suitability and treatment boundaries before any recommendation. Results vary and develop gradually.",
    suitableFor: [
      "Adults with localised bra-line or upper-back fullness",
      "Clients seeking contour-focused treatment",
      "People comfortable with gradual changes over time",
      "Those cleared through consultation and health screening",
    ],
    whatToExpect: [
      "Consultation to assess area and treatment suitability",
      "Cooling session delivered with clinical monitoring",
      "Aftercare guidance and review timeline",
      "Progress assessment and optional further planning",
    ],
    timeline:
      "Session count is tailored to the area profile and target shape. Review appointments track progress and guide any next steps.",
    fromPrice: "£149",
    faqs: [
      {
        question: "Is bra-line treatment common?",
        answer: "It can be suitable for selected clients with localised fullness in that area.",
      },
      {
        question: "Can this be combined with flank treatment?",
        answer: "In some cases, yes. Combined planning is discussed at consultation.",
      },
      {
        question: "Will clothes feel different immediately?",
        answer: "Changes are gradual, so immediate differences are not expected for everyone.",
      },
      {
        question: "How is comfort managed during treatment?",
        answer: "Your clinician monitors comfort and explains expected sensations throughout.",
      },
      {
        question: "How do I start?",
        answer: "Book a consultation online or call 0330 053 5015.",
      },
    ],
  },
] as const;

export const treatmentAreaCards = treatmentAreas.map((area) => ({
  title: area.navLabel,
  href: `/fat-freezing-birmingham/${area.slug}/`,
  blurb: area.cardBlurb,
  image: area.heroImage,
  alt: area.heroAlt,
}));

export const pricingRows = [
  {
    area: "Abdomen",
    fromPrice: "£149",
  },
  {
    area: "Love Handles (Flanks)",
    fromPrice: "£149",
  },
  {
    area: "Inner Thighs",
    fromPrice: "£149",
  },
  {
    area: "Outer Thighs",
    fromPrice: "£149",
  },
  {
    area: "Upper Arms",
    fromPrice: "£129",
  },
  {
    area: "Bra / Back Fat",
    fromPrice: "£149",
  },
] as const;

export function getAreaBySlug(slug: string) {
  return treatmentAreas.find((area) => area.slug === slug);
}

export function getAreaPath(slug: AreaSlug) {
  return `/fat-freezing-birmingham/${slug}/`;
}
