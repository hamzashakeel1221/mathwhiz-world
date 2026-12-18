export const site = {
  name: "MathWhiz World Academy",
  shortName: "MathWhiz World",
  tagline: "Understand. Practice. Apply. Succeed.",
  description:
    "Personalised one-to-one online Maths tuition for Year 4 to 11. O-Level, IGCSE, GCSE, Edexcel and Cambridge Checkpoint specialist teaching students worldwide.",
  email: "onlinemathstutor118@gmail.com",
  phoneDisplay: "+92 349 5047810",
  phoneHref: "tel:+923495047810",
  whatsapp: "https://wa.me/923495047810",
  sessions: "Worldwide Online Sessions",
  socials: {
    facebook: {
      label: "Facebook",
      handle: "MathWhiz World Academy",
      href: "https://www.facebook.com/share/1CMC1KmrH8/",
    },
    instagram: {
      label: "Instagram",
      handle: "@mathwhiz.world",
      href: "https://www.instagram.com/mathwhiz.world",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "MathWhiz World Academy",
      href: "https://www.linkedin.com/company/mathwhiz-world-academy/",
    },
  },
  founder: {
    name: "Samra",
    role: "Founder & Math Tutor",
    title: "O-Level Maths Specialist",
    since: 2021,
    /** e.g. "/images/founder.jpg". Leave null to show the monogram card. */
    photo: "/images/founder.jpg" as string | null,
  },
} as const;

export function siteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return url.replace(/\/+$/, "");
}

export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string; description: string }[];
};

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About Us",
    children: [
      { href: "/about", label: "Our Academy", description: "Who we are and how we teach" },
      {
        href: "/about#founder",
        label: "Meet the Founder",
        description: "Samra, O-Level Maths specialist",
      },
      {
        href: "/about#experience",
        label: "Teaching Experience",
        description: "Since 2021, students worldwide",
      },
    ],
  },
  {
    href: "/services",
    label: "Our Services",
    children: [
      {
        href: "/services#tuition",
        label: "One-to-One Tuition",
        description: "Personalised, focused sessions",
      },
      {
        href: "/services#exam-prep",
        label: "Exam Preparation",
        description: "Past papers and exam strategy",
      },
      {
        href: "/services#included",
        label: "What's Included",
        description: "Lesson plans, worksheets, reports",
      },
    ],
  },
  {
    href: "/curricula",
    label: "Curricula",
    children: [
      {
        href: "/curricula#boards",
        label: "Supported Boards",
        description: "CAIE, IGCSE, GCSE, AQA, IB and more",
      },
      {
        href: "/curricula#global",
        label: "Global Learning",
        description: "UK, USA, UAE, Pakistan and beyond",
      },
    ],
  },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
];
