import type { LucideIcon } from "lucide-react";
import {
  Award,
  BarChart3,
  BookOpenCheck,
  Brain,
  ClipboardList,
  FileText,
  GraduationCap,
  HandHeart,
  Headphones,
  Laptop,
  LineChart,
  MonitorPlay,
  Presentation,
  ShieldCheck,
  Star,
  Target,
  Trophy,
  TrendingUp,
  Users,
} from "lucide-react";

export type Feature = { icon: LucideIcon; title: string; text?: string };

export const highlights: Feature[] = [
  { icon: Trophy, title: "Proven Teaching Approach" },
  { icon: Users, title: "Personalised Learning Plan" },
  { icon: Star, title: "Exam Preparation" },
  { icon: BarChart3, title: "Focused Progress" },
];

export const boardsLine = ["Cambridge", "CAIE", "IGCSE", "GCSE", "Edexcel", "Cambridge Checkpoint"];

export const approach: Feature[] = [
  { icon: Brain, title: "Understand the Concept", text: "Clear, step-by-step explanations." },
  {
    icon: Presentation,
    title: "Practice with Confidence",
    text: "Guided questions and worksheets.",
  },
  { icon: LineChart, title: "Track Progress", text: "Regular feedback and reports." },
  { icon: Trophy, title: "Achieve Your Goals", text: "Exam-ready, confident learners." },
];

export const services: (Feature & { id?: string })[] = [
  {
    id: "tuition",
    icon: Users,
    title: "One-to-One Maths Tuition",
    text: "Personalised learning with focused attention.",
  },
  { icon: Presentation, title: "Concept Explanations", text: "Clear, step-by-step explanations." },
  { icon: FileText, title: "Past-Paper Practice", text: "Build exam confidence with past papers." },
  {
    id: "exam-prep",
    icon: ClipboardList,
    title: "Exam Preparation",
    text: "Targeted preparation for top grades.",
  },
  { icon: TrendingUp, title: "Progress Tracking", text: "Regular feedback on your progress." },
  { icon: Headphones, title: "Doubt Support", text: "Get help whenever you need it." },
];

export const whyChoose = [
  "Interactive & engaging online sessions",
  "Experienced and qualified tutor",
  "Flexible timings (Mon – Sun)",
  "Personalised learning plan",
  "Exam-focused preparation",
  "Support for international students",
];

export const included = [
  "Personalised lesson plans",
  "Practice worksheets",
  "Regular progress reports",
  "Exam strategy tips",
  "Homework support",
];

export const qualifications = [
  { icon: GraduationCap, title: "Bachelor's Degree in Mathematics" },
  {
    icon: Laptop,
    title: "Excellence in Online Teaching",
    text: "Johns Hopkins University via Coursera",
  },
  { icon: MonitorPlay, title: "Learn to Teach Online", text: "UNSW via Coursera" },
  { icon: BookOpenCheck, title: "English Level II & English Business Course" },
];

export const experience = [
  "Teaching Mathematics to international students",
  "Conducting personalised one-to-one online sessions",
  "Designing lesson plans, assignments and assessments",
  "Providing exam preparation and past-paper practice",
  "Supporting students across Cambridge, CAIE, IGCSE, GCSE & Edexcel",
];

export type Region = "uk" | "us" | "pk" | "ae" | "intl";

export const regions: { code: Region; name: string; detail: string }[] = [
  { code: "uk", name: "UK", detail: "National Curriculum" },
  { code: "us", name: "USA", detail: "Common Core" },
  { code: "pk", name: "Pakistan", detail: "FBISE & Boards" },
  { code: "intl", name: "International", detail: "IB & More" },
  { code: "ae", name: "UAE & Middle East", detail: "Various Curricula" },
];

export const examBoards: { short: string; name: string; detail: string }[] = [
  { short: "CAIE", name: "Cambridge", detail: "O-Level (CAIE)" },
  { short: "IGCSE", name: "IGCSE", detail: "Cambridge" },
  { short: "GCSE", name: "GCSE", detail: "Edexcel" },
  { short: "AQA", name: "AQA", detail: "GCSE" },
  { short: "OxfordAQA", name: "Oxford", detail: "International" },
  { short: "CP", name: "Cambridge Checkpoint", detail: "Lower Secondary" },
];

export const curriculaWhy = [
  "Expert support for multiple curricula",
  "Concept clarity with step-by-step teaching",
  "Personalised learning plans",
  "Focused exam preparation",
  "Interactive online sessions",
];

export const testimonials = [
  {
    quote:
      "MathWhiz World Academy has really boosted my confidence in Maths. The step-by-step explanations are amazing!",
    author: "O-Level Student",
    detail: "CAIE",
  },
  {
    quote:
      "I love the interactive sessions! Concepts are crystal clear and I'm scoring better in my exams.",
    author: "IGCSE Student",
    detail: "Cambridge",
  },
  {
    quote: "A very supportive tutor who explains everything so well. Highly recommended!",
    author: "GCSE Student",
    detail: "Edexcel",
  },
  {
    quote: "Thanks to MathWhiz World Academy, I now enjoy Maths and achieve great results!",
    author: "Year 7 Student",
    detail: "Lower Secondary",
  },
];

export const achievements: Feature[] = [
  { icon: BarChart3, title: "Top grades in O-Level & IGCSE" },
  { icon: Award, title: "Excellent results in GCSE" },
  { icon: Trophy, title: "Strong progress in Edexcel & AQA" },
  { icon: GraduationCap, title: "Confident learners across all curricula" },
];

export const faqs = [
  {
    q: "What levels do you teach?",
    a: "We teach Year 4 to 11 Mathematics, including O-Level, IGCSE, GCSE and more.",
  },
  {
    q: "Which curricula and boards do you cover?",
    a: "Cambridge (CAIE), IGCSE, GCSE, Edexcel, AQA, Oxford, IB and more.",
  },
  {
    q: "Are the sessions online?",
    a: "Yes, all sessions are conducted online through an interactive digital whiteboard.",
  },
  {
    q: "How are the lessons conducted?",
    a: "With step-by-step explanations, practice questions and personalised support.",
  },
  {
    q: "Do you offer a free trial class?",
    a: "Yes! Book a FREE trial class to experience our teaching approach.",
  },
  {
    q: "What if my child has doubts later?",
    a: "You can reach out for doubt support anytime, during or after the session.",
  },
  {
    q: "How do I book a session?",
    a: "Simply contact us by email, WhatsApp, social media or the contact form to schedule a session at your convenience.",
  },
  {
    q: "What are the class timings?",
    a: "We offer flexible timings, Monday to Sunday, to suit your schedule.",
  },
  {
    q: "Is there homework or practice?",
    a: "Yes, we provide practice worksheets and homework for better progress.",
  },
  {
    q: "Why choose MathWhiz World Academy?",
    a: "Because we focus on concept clarity, personalised learning and your success!",
  },
];

export const trustBadges: Feature[] = [
  { icon: MonitorPlay, title: "Interactive Online Sessions" },
  { icon: ShieldCheck, title: "Safe & Supportive Learning" },
  { icon: Trophy, title: "Proven Track Record" },
  { icon: HandHeart, title: "Personalised Learning Support" },
];

export { Target };
