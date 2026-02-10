export const siteConfig = {
  name: "Fat Freezing Birmingham",
  legalName: "Fat Freezing Birmingham",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatfreezebirmingham.co.uk",
  email: "hello@fatfreezebirmingham.co.uk",
  phone: "0330 053 5015",
  phoneHref: "tel:03300535015",
  addressLine: "1 Colmore Row, Birmingham B3 2BJ",
  address: {
    streetAddress: "1 Colmore Row",
    addressLocality: "Birmingham",
    postalCode: "B3 2BJ",
    addressCountry: "GB",
  },
  coordinates: {
    latitude: 52.48196,
    longitude: -1.90011,
  },
  openingHours: ["Mo-Fr 09:00-19:00", "Sa 10:00-16:00"],
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: readonly { label: string; href: string }[];
};

export const areaMenuItems = [
  { label: "Abdomen", href: "/fat-freezing-birmingham/abdomen/" },
  { label: "Love Handles (Flanks)", href: "/fat-freezing-birmingham/love-handles/" },
  { label: "Inner Thighs", href: "/fat-freezing-birmingham/inner-thighs/" },
  { label: "Outer Thighs", href: "/fat-freezing-birmingham/outer-thighs/" },
  { label: "Upper Arms", href: "/fat-freezing-birmingham/upper-arms/" },
  { label: "Bra / Back Fat", href: "/fat-freezing-birmingham/bra-back-fat/" },
] as const;

export const headerNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Fat Freezing", href: "/fat-freezing-birmingham/", children: areaMenuItems },
  { label: "Pricing", href: "/pricing/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const footerNav = [
  { label: "Home", href: "/" },
  { label: "Fat Freezing", href: "/fat-freezing-birmingham/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
  { label: "Book Consultation", href: "/book/" },
] as const;

export const trustStripItems = [
  "Birmingham city centre",
  "Consultation-led planning",
  "Transparent pricing",
  "Safety-first process",
] as const;

export const homeFaqPreview = [
  {
    question: "What is fat freezing?",
    answer:
      "Fat freezing is a non-surgical treatment that uses controlled cooling to target stubborn fat cells in specific areas.",
  },
  {
    question: "Is fat freezing a weight-loss treatment?",
    answer:
      "No. It is used for body contouring in selected areas and is not a replacement for medical weight-loss care.",
  },
  {
    question: "How soon can I return to normal routine?",
    answer: "Most clients resume normal day-to-day activity shortly after treatment, depending on individual comfort.",
  },
  {
    question: "How many sessions are usually needed?",
    answer:
      "Session plans vary by area and goal. Your treatment plan is confirmed after consultation and suitability checks.",
  },
  {
    question: "Do results look immediate?",
    answer: "Changes are gradual. Progress is usually reviewed over several weeks, and results vary between individuals.",
  },
] as const;

export const globalDisclaimers = {
  medical:
    "Information on this website is educational and does not replace individual medical advice. A consultation is required before treatment.",
  suitability:
    "Fat freezing is not suitable for everyone. We always check suitability, contraindications, and treatment goals first.",
  outcomes:
    "Results vary by person and treatment area. Cryolipolysis supports contouring and is not intended as a weight-loss treatment.",
} as const;

export const bookingAreas = [
  "Abdomen",
  "Love Handles (Flanks)",
  "Inner Thighs",
  "Outer Thighs",
  "Upper Arms",
  "Bra / Back Fat",
  "Not Sure Yet",
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: readonly FaqItem[] = [
  {
    question: "How does cryolipolysis work?",
    answer:
      "The treatment applies controlled cooling to a selected area. Over time, the body naturally processes targeted fat cells.",
  },
  {
    question: "Is fat freezing painful?",
    answer:
      "Most people feel cold and pressure at the start. Comfort usually improves as the area adapts. Sensation varies by person.",
  },
  {
    question: "How long does one session take?",
    answer:
      "Session length depends on area and applicator choice. Your clinician will explain your expected treatment time during consultation.",
  },
  {
    question: "Can I treat more than one area?",
    answer:
      "In some cases, yes. This depends on your suitability, goals, and treatment plan discussed at consultation.",
  },
  {
    question: "When do people usually notice changes?",
    answer:
      "Results are usually gradual and reviewed over several weeks. The timeline differs from person to person.",
  },
  {
    question: "Is there downtime after fat freezing?",
    answer:
      "Most people return to normal routine quickly, but temporary redness, numbness, or tenderness can occur.",
  },
  {
    question: "Who is this treatment suitable for?",
    answer:
      "It is generally considered for adults with localised stubborn fat and stable lifestyle habits, following a suitability check.",
  },
  {
    question: "Who should avoid treatment?",
    answer:
      "Certain medical conditions may make treatment unsuitable. We review your medical history before any recommendation.",
  },
  {
    question: "Does fat freezing tighten skin?",
    answer:
      "Fat freezing is intended for contouring. Skin response varies and no skin-tightening outcome is guaranteed.",
  },
  {
    question: "Is fat freezing permanent?",
    answer:
      "Treated fat cells can reduce in number, but long-term appearance still depends on lifestyle and individual factors.",
  },
  {
    question: "Can men have fat freezing?",
    answer: "Yes, men may be suitable for treatment, depending on area, goals, and suitability review.",
  },
  {
    question: "Can fat freezing treat obesity?",
    answer: "No. It is a contouring treatment and not a treatment for obesity.",
  },
  {
    question: "How many sessions might I need?",
    answer: "Some people have one session, while others choose more. Plans are based on area and desired contour outcome.",
  },
  {
    question: "Do you offer consultations in Birmingham?",
    answer: "Yes. Consultations are available at 1 Colmore Row, Birmingham B3 2BJ.",
  },
  {
    question: "What should I do before treatment?",
    answer:
      "Follow your clinician's pre-treatment advice, including any guidance on hydration, skin care, and medical disclosure.",
  },
  {
    question: "What happens after treatment?",
    answer:
      "You receive aftercare guidance and a review timeline. Any expected short-term effects are explained before you leave.",
  },
  {
    question: "Are there side effects?",
    answer:
      "Temporary effects like redness, tingling, tenderness, or numbness can happen. Serious complications are uncommon but discussed at consultation.",
  },
  {
    question: "Can I exercise after a session?",
    answer:
      "Many clients return to normal activity quickly, but follow the personalised advice provided by your clinician.",
  },
  {
    question: "How much does treatment cost?",
    answer:
      "Pricing starts from area-specific rates. Exact cost depends on area, session plan, and suitability assessment.",
  },
  {
    question: "How do I book?",
    answer:
      "Use the online booking form or call 0330 053 5015. We will arrange a consultation first.",
  },
] as const;

export const testimonials = [
  {
    name: "Birmingham patient",
    quote: "The consultation was clear and realistic. I understood both the options and the limits before booking.",
  },
  {
    name: "City-centre patient",
    quote: "The clinic felt professional, and the pricing was explained without pressure.",
  },
  {
    name: "West Midlands patient",
    quote: "I appreciated the safety-first approach and the follow-up review after treatment.",
  },
] as const;
