// Single source of truth for MBSB 2.0 site content.
// Spelling/data fixes belong here, not in individual section components.

export const EVENT = {
  name: "Mainland Business Strategy Bootcamp",
  edition: "MBSB 2.0",
  theme: "Acres of Diamond",
  datesLong: "Thursday 5th and Friday 6th November 2026",
  datesShort: "November 5 and 6, 2026",
  time: "9:30AM to 4:30PM daily",
  venue: "The Zone, Gbagada, Lagos",
  ticketUrl: "https://tix.africa/mbsb",
  countdownTarget: "2026-11-05T09:30:00+01:00",
  convenerName: "Babajide Benson",
  organiser: "Mainland Bootcamp and CAST PR",
};

export const METADATA = {
  title: "MBSB 2.0 | Mainland Business Strategy Bootcamp | Acres of Diamond",
  description:
    "A 2-day strategy masterclass for business owners, entrepreneurs and mid-senior managers. November 5 and 6, 2026, The Zone, Gbagada, Lagos.",
};

export const HERO = {
  eyebrow: "Acres of Diamond",
  headline: "Mainland Business Strategy Bootcamp",
  subline:
    "Thursday 5th and Friday 6th November 2026. The Zone, Gbagada, Lagos. 9:30AM to 4:30PM daily.",
  ctaLabel: "Secure Your Seat",
};

export const STATS = [
  { value: "2", label: "Days" },
  { value: "10", label: "Faculty Experts" },
  { value: "1", label: "Convener" },
  { value: "1", label: "Blueprint" },
];

export const ABOUT = {
  body: "The Mainland Business Strategy Bootcamp (MBSB) is a 2-day strategy masterclass designed for business owners, entrepreneurs and mid-senior managers. It is curated to help you find the Acres of Diamond: the untapped wealth and potential already within your business, your sector and its operating environment. Over two days, MBSB will provide the actionable blueprint you need to rethink your business model and prepare for major shifts, like the 2026 tax law.",
  checklistTitle: "You will learn how to:",
  checklist: [
    "Secure your business legally and financially against upcoming tax and compliance changes.",
    "Systemize your operations to scale from local success to national distribution.",
    "Master AI and digital tools to future-proof your sales and efficiency.",
    "Attract, retain, and inspire the talent that drives execution.",
  ],
};

export const TOPICS: string[] = [
  "Artificial Intelligence",
  "Digitization",
  "HR and Performance Management",
  "Innovation",
  "Legal",
  "Operations",
  "Personal and Professional Branding",
  "Sales and Marketing",
  "Social Media",
  "Taxation",
];

export type Speaker = {
  name: string;
  photo: string;
  talk: string;
  bio: string;
};

export const SPEAKERS: Speaker[] = [
  {
    name: "Lampe Omoyele",
    photo: "lampe-omoyele.jpg",
    talk: "Brand and Standout",
    bio: "Brand manager extraordinaire, Author of Memoirs of A Brand Manager",
  },
  {
    name: "Dr. Adeyinka Hassan",
    photo: "adeyinka-hassan.jpg",
    talk: "Legal Proofing Your Business",
    bio: "Barrister and Solicitor, Corporate Governance and Compliance Expert",
  },
  {
    name: "Tolulope Olorundero",
    photo: "tolulope-olorundero.jpg",
    talk: "LinkedIn Optimisation",
    bio: "B2B Communications and LinkedIn Optimization Expert",
  },
  {
    name: "Adeniyi Bamgboye",
    photo: "adeniyi-bamgboye.jpg",
    talk: "Nigeria 2026 Tax Reform",
    bio: "Finance and Tax Professional, Weekly BusinessDay columnist",
  },
  {
    name: "Kemi Shonubi",
    photo: "kemi-shonubi.jpg",
    talk: "Hire Right, Retain Well",
    bio: "Award-winning HR Leader and Board Advisor on People and Strategy",
  },
  {
    name: "Chukwudi Ezugwu",
    photo: "chukwudi-ezugwu.jpg",
    talk: "Take Your Social Media Seriously",
    bio: "Social Media Buff and Host of The Honest Bunch Podcast",
  },
  {
    name: "Joseph Edgar",
    photo: "joseph-edgar.jpg",
    talk: "Winning with Sales",
    bio: "Investment Banker and Lead Faculty of the annual Sales Masterclass",
  },
  {
    name: "Adebimpe Osanyituyi",
    photo: "adebimpe-osanyituyi.jpg",
    talk: "Cracking the Operations Code",
    bio: "Founder of Dios Dlite, 2024 Top 100 Fastest Growing SME Leader",
  },
  {
    name: "Olusegun Enitan Dada",
    photo: "olusegun-enitan-dada.jpg",
    talk: "Digitize It",
    bio: "Entrepreneur, FinTech Bro, and Founder of IT Horizon",
  },
  {
    name: "Lanre Bamsata",
    photo: "lanre-bamsata.jpg",
    talk: "AI for Business",
    bio: "Technology strategist and Founder of Optimus AI Labs",
  },
];

export type AgendaSession = {
  time: string;
  title: string;
  speaker: string;
};

// PENDING CAST CONFIRMATION: session times and order are placeholders.
export const AGENDA: { label: string; sessions: AgendaSession[] }[] = [
  {
    label: "Day 1",
    sessions: [
      { time: "9:30AM", title: "Registration and Welcome", speaker: "" },
      { time: "10:00AM", title: "Brand and Standout", speaker: "Lampe Omoyele" },
      { time: "11:15AM", title: "Legal Proofing Your Business", speaker: "Dr. Adeyinka Hassan" },
      { time: "12:30PM", title: "Nigeria 2026 Tax Reform", speaker: "Adeniyi Bamgboye" },
      { time: "1:30PM", title: "Lunch and Networking", speaker: "" },
      { time: "2:30PM", title: "Hire Right, Retain Well", speaker: "Kemi Shonubi" },
      { time: "3:30PM", title: "Take Your Social Media Seriously", speaker: "Chukwudi Ezugwu" },
    ],
  },
  {
    label: "Day 2",
    sessions: [
      { time: "9:30AM", title: "Day 2 Kickoff", speaker: "" },
      { time: "10:00AM", title: "Winning with Sales", speaker: "Joseph Edgar" },
      { time: "11:15AM", title: "Cracking the Operations Code", speaker: "Adebimpe Osanyituyi" },
      { time: "12:30PM", title: "Digitize It", speaker: "Olusegun Enitan Dada" },
      { time: "1:30PM", title: "Lunch and Networking", speaker: "" },
      { time: "2:30PM", title: "AI for Business", speaker: "Lanre Bamsata" },
      { time: "3:30PM", title: "LinkedIn Optimisation", speaker: "Tolulope Olorundero" },
      { time: "4:15PM", title: "Closing: Your Acres of Diamond Blueprint", speaker: "Babajide Benson" },
    ],
  },
];

export const AGENDA_NOTE = "Draft schedule. Final session times will be confirmed closer to the event.";

export const GALLERY = {
  title: "Inside MBSB 1.0",
  subtitle: "Moments from the 2025 edition.",
  emptyNote: "Photos from MBSB 1.0 arriving soon.",
  folder: "images/gallery",
  filenames: Array.from({ length: 12 }, (_, i) => `mbsb-${String(i + 1).padStart(2, "0")}.jpg`),
  placeholderCount: 6,
};

export const CONVENER = {
  quote:
    "Join us to get the high-level blueprint you need to transform your vision into an Acre of Diamond: a resilient, profitable, and scalable enterprise.",
  name: "Babajide Benson",
  title: "Convener",
  photo: "babajide-benson.jpg",
};

export type TicketTier = {
  name: string;
  price: string;
  featured: boolean;
  benefits: string[];
};

// PENDING CAST CONFIRMATION: ticket benefits below.
export const TICKETS: TicketTier[] = [
  {
    name: "Executive",
    price: "49,999",
    featured: false,
    benefits: [
      "Full access to both bootcamp days",
      "All 10 faculty sessions",
      "Lunch and refreshments daily",
      "Certificate of participation",
    ],
  },
  {
    name: "Premium",
    price: "99,999",
    featured: true,
    benefits: [
      "Everything in Executive",
      "Front-row priority seating",
      "Exclusive networking session with the faculty and convener",
      "Bootcamp resource pack and templates",
    ],
  },
];

export const SPONSOR_PARTNERS: string[] = [
  "CAST",
  "City 105.1 FM",
  "Enterprise CEO",
  "Mainland 98.3 FM",
  "TVC Communications",
  "Barnash and Edgar Consulting",
];

export const SPONSOR_PANEL = {
  title: "Partner With MBSB 2.0",
  body: "Put your brand in front of hundreds of ambitious business owners, entrepreneurs, and decision makers over two days.",
  ctaLabel: "Become a Sponsor",
  // PENDING CAST CONFIRMATION: interim contact below. REPLACE WITH REAL EMAIL IF YOU HAVE IT.
  ctaHref: "mailto:info@castpr.com.ng",
};

export const CTA = {
  headline: "Ready to Find Your Acres of Diamond?",
  subline:
    "Two days. Ten experts. One blueprint for a resilient, profitable, and scalable enterprise.",
  ctaLabel: "Get Your Ticket Now",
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
      "MBSB 2.0 is fully in-person at The Zone, Gbagada, Lagos. The bootcamp format depends on live interaction, workshops, and networking in the room.",
  },
  {
    question: "What is included in my ticket?",
    answer:
      "Every ticket covers full access to both days, all 10 faculty sessions, and lunch and refreshments daily. Premium adds priority seating, a networking session with the faculty and convener, and the bootcamp resource pack.",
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
      "Registration is at tix.africa/mbsb. Choose your tier, complete payment, and your confirmation arrives by email.",
  },
];
