// Single source of truth for MBSB 2.0 site content.
// Spelling/data fixes belong here, not in individual section components.

// PENDING CAST CONFIRMATION, replace with the official MBSB Selar store URL.
export const TICKET_URL = "https://selar.com";

export const EVENT = {
  name: "Mainland Business Strategy Bootcamp",
  edition: "MBSB 2.0",
  datesLong: "Thursday 5th and Friday 6th November 2026",
  datesShort: "November 5 and 6, 2026",
  time: "9:30AM to 4:30PM daily",
  venue: "Ruby Hall, The Zone, Gbagada, Lagos",
  countdownTarget: "2026-11-05T09:30:00+01:00",
  convenerName: "Babajide Benson",
  organiser: "Mainland Bootcamp and CAST PR",
};

export const METADATA = {
  title: "MBSB 2.0 | Mainland Business Strategy Bootcamp | November 2026",
  description:
    "A 2-day strategy masterclass on Scaling, Operations, Strategy, and Governance for business owners, entrepreneurs and mid-senior managers. November 5 and 6, 2026, Ruby Hall, The Zone, Gbagada, Lagos.",
};

export const HERO = {
  pillDate: "Nov 5-6, 2026",
  pillVenue: "Ruby Hall, Lagos",
  headlineLine1: "Build a Business",
  headlineLine2: "That Scales and Lasts",
  subline: "Scaling. Operations. Strategy. Governance.",
  ctaLabel: "Get Early Bird Access",
};

export const STATS = [
  { value: "2", label: "Days" },
  { value: "4", label: "Pillars" },
  { value: "1", label: "Pitch Competition" },
  { value: "1", label: "Blueprint" },
];

// PENDING CAST CONFIRMATION, drafted copy.
export const ABOUT = {
  title: "Built for Operators Who Are Ready to Scale",
  body: "The Mainland Business Strategy Bootcamp (MBSB) is a 2-day strategy masterclass for business owners, entrepreneurs and mid-senior managers. Over two days at Ruby Hall, The Zone, you will work through the systems that take a business from founder-run to built-to-last, guided by leaders who have done it at national scale.",
  checklistTitle: "You will learn how to:",
  checklist: [
    "Scale beyond the founder: distribution, capital readiness, and growth systems.",
    "Run tighter operations: processes, talent, and performance that hold at volume.",
    "Sharpen strategy: position your business for macro-economic shifts and new market realities.",
    "Institutionalize governance: legal structure, compliance, and boards that protect the business.",
  ],
};

export type Pillar = {
  index: string;
  name: string;
  line: string;
};

// PENDING CAST CONFIRMATION on the supporting lines.
export const PILLARS: Pillar[] = [
  { index: "01", name: "Scaling", line: "Growth systems, market expansion, and capital readiness." },
  { index: "02", name: "Operations", line: "Process, performance management, and high-performing talent." },
  { index: "03", name: "Strategy", line: "Positioning, sales, and digital transformation." },
  { index: "04", name: "Governance", line: "Legal structure, compliance, and institutional discipline." },
];

export type SpeakerCategory =
  | "Keynote"
  | "Enterprise Scale"
  | "Corporate Governance"
  | "Finance and Capital"
  | "Talent and HR"
  | "Digital Transformation"
  | "Sales and Growth";

export type Speaker2026 = {
  category: SpeakerCategory;
  confirmed: false;
} | {
  category: SpeakerCategory;
  confirmed: true;
  name: string;
  photo: string;
  talk: string;
  linkedinUrl?: string;
};

// The 2026 lineup. Each speaker entry has name, photo, talk, and optional linkedinUrl.
export const SPEAKERS_2026: Speaker2026[] = [
  { category: "Keynote", confirmed: true, name: "Cosmas Maduka", photo: "cosmas-maduka.png", talk: "" },
  { category: "Keynote", confirmed: true, name: "Gbenga Totoyi", photo: "gbenga-totoyi.png", talk: "" },
  { category: "Enterprise Scale", confirmed: true, name: "Mrs. Audrey Ogbechie", photo: "audrey-ogbechie.png", talk: "" },
  { category: "Corporate Governance", confirmed: true, name: "Mrs. Oluwatoyin Bakare", photo: "oluwatoyin-bakare.png", talk: "" },
  { category: "Finance and Capital", confirmed: true, name: "Paul Onwuanibe", photo: "paul-onwuanibe.png", talk: "" },
  { category: "Talent and HR", confirmed: true, name: "Reverend Sam Adeyemi", photo: "sam-adeyemi.png", talk: "" },
  { category: "Digital Transformation", confirmed: true, name: "Tinuke Bosun-Okunsaga", photo: "tinuke-bosun-okunsaga.png", talk: "" },
  { category: "Sales and Growth", confirmed: true, name: "Tricia Biz", photo: "tricia-biz.png", talk: "" },
];

export const SPEAKERS_2026_COPY = {
  title: "The 2026 Faculty",
  subtitle: "Leaders who have built and governed at national scale.",
  note: "More speakers to be announced.",
};

export const FACULTY_2025 = {
  title: "The 2025 Faculty",
  note: "MBSB 1.0 brought together ten leading practitioners across brand, legal, tax, HR, sales, operations, and AI.",
  members: [
    { name: "Lampe Omoyele", photo: "lampe-omoyele.jpg" },
    { name: "Dr. Adeyinka Hassan", photo: "adeyinka-hassan.jpg" },
    { name: "Tolulope Olorundero", photo: "tolulope-olorundero.jpg" },
    { name: "Adeniyi Bamgboye", photo: "adeniyi-bamgboye.jpg" },
    { name: "Kemi Shonubi", photo: "kemi-shonubi.jpg" },
    { name: "Chukwudi Ezugwu", photo: "chukwudi-ezugwu.jpg" },
    { name: "Joseph Edgar", photo: "joseph-edgar.jpg" },
    { name: "Adebimpe Osanyituyi", photo: "adebimpe-osanyituyi.jpg" },
    { name: "Olusegun Enitan Dada", photo: "olusegun-enitan-dada.jpg" },
    { name: "Lanre Bamsata", photo: "lanre-bamsata.jpg" },
  ],
};

export type AgendaSession = {
  time: string;
  title: string;
};

// PENDING CAST CONFIRMATION, structure from the client workplan, session
// details follow speaker confirmations.
export const AGENDA: { label: string; sessions: AgendaSession[] }[] = [
  {
    label: "Day 1",
    sessions: [
      { time: "9:30AM", title: "Registration and Welcome" },
      { time: "10:00AM", title: "Opening Keynote" },
      { time: "11:30AM", title: "Masterclass Block: Scaling" },
      { time: "1:00PM", title: "Lunch and Networking" },
      { time: "2:00PM", title: "Masterclass Block: Operations" },
      { time: "3:30PM", title: "Panel and Q&A" },
      { time: "4:30PM", title: "Close of Day 1" },
    ],
  },
  {
    label: "Day 2",
    sessions: [
      { time: "9:30AM", title: "Day 2 Kickoff" },
      { time: "10:00AM", title: "Keynote" },
      { time: "11:30AM", title: "Masterclass Block: Strategy" },
      { time: "1:00PM", title: "Lunch and Networking" },
      { time: "2:00PM", title: "Masterclass Block: Governance" },
      { time: "3:00PM", title: "Pitch Competition" },
      { time: "4:00PM", title: "Sponsor Spotlights and Closing Remarks" },
    ],
  },
];

export const AGENDA_NOTE = "Draft outline. Full sessions announced with the faculty.";

export const GALLERY = {
  title: "Inside MBSB 1.0",
  subtitle: "Moments from the 2025 edition.",
  emptyNote: "Photos from MBSB 1.0 arriving soon.",
  folder: "images/gallery",
  filenames: Array.from({ length: 12 }, (_, i) => `mbsb-${String(i + 1).padStart(2, "0")}.jpg`),
  placeholderCount: 6,
};

// PENDING CAST CONFIRMATION
export const CONVENER = {
  quote: "MBSB 2.0 is where serious operators come to build businesses that outlast them.",
  name: "Babajide Benson",
  title: "Convener",
  photo: "babajide-benson.jpg",
};

export type TicketTier = {
  name: string;
  price: string;
  featured: boolean;
  badge?: string;
  ctaLabel: string;
  benefits: string[];
};

const TICKET_BENEFITS = [
  "Full access to both bootcamp days",
  "All keynotes, masterclasses, and the pitch competition",
  "Executive workbook and delegate kit",
  "Certificate of Attendance",
  "Compiled speaker slides after the event",
];

// PENDING CAST CONFIRMATION, pricing per client workplan, awaiting explicit sign-off.
export const TICKETS: TicketTier[] = [
  {
    name: "Early Bird",
    price: "80,000",
    featured: true,
    badge: "Save NGN 20,000",
    ctaLabel: "Get Early Bird Access",
    benefits: TICKET_BENEFITS,
  },
  {
    name: "Regular",
    price: "100,000",
    featured: false,
    ctaLabel: "Register at Regular Rate",
    benefits: TICKET_BENEFITS,
  },
];

export const SPONSOR_PANEL = {
  title: "Partner With MBSB 2.0",
  body: "Put your brand in front of hundreds of ambitious business owners, entrepreneurs, and decision makers across two days in Lagos, with media coverage across radio and TV.",
  ctaLabel: "Become a Sponsor",
  // PENDING CAST CONFIRMATION: interim contact below. REPLACE WITH REAL EMAIL IF YOU HAVE IT.
  ctaHref: "mailto:info@castpr.com.ng",
  note: "Sponsorship and media partners announced soon.",
};

// PENDING CAST CONFIRMATION on the headline copy.
export const CTA = {
  headline: "Build a Business That Scales and Lasts.",
  subline: "Two days in Lagos. Scaling, Operations, Strategy, and Governance.",
  ctaLabel: "Get Early Bird Access",
};

export const FOOTER = {
  organisedBy: "Organised by Mainland Bootcamp and CAST PR",
  copyright: "© 2026 Mainland Business Strategy Bootcamp",
};

export type FAQItem = {
  question: string;
  answer: string;
};

export const FAQS: FAQItem[] = [
  {
    question: "Is this event online or in-person?",
    answer:
      "MBSB 2.0 is fully in-person at Ruby Hall, The Zone, Gbagada, Lagos. The bootcamp format depends on live interaction, workshops, and networking in the room.",
  },
  {
    question: "What is included in my ticket?",
    answer:
      "Every ticket covers full access to both days, all keynotes and masterclasses, the pitch competition, the executive workbook and delegate kit, and a Certificate of Attendance. Compiled speaker slides are shared with all verified participants after the event.",
  },
  {
    question: "Can I get a refund if I cannot attend?",
    // PENDING CAST CONFIRMATION
    answer:
      "Tickets are non-refundable but transferable. Contact the organisers before the event date to transfer your ticket to a colleague.",
  },
  {
    question: "Who should attend MBSB 2.0?",
    answer:
      "Business owners, entrepreneurs, and mid-senior managers who want an actionable blueprint, not theory. If you run a business or a P and L, this was designed for you.",
  },
  {
    question: "Will sessions be recorded?",
    // PENDING CAST CONFIRMATION
    answer:
      "Selected highlights may be shared after the event, but full recordings will not be distributed. The value of MBSB 2.0 is in the room.",
  },
  {
    question: "How do I register?",
    answer:
      "Registration is on the official MBSB Selar page. Choose Early Bird or Regular, complete payment, and your confirmation arrives by email.",
  },
];
