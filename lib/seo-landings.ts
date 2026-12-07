import type { Faq } from "@/lib/about-zigex";

/**
 * Pages that answer what people type into Google ("internship places in
 * Bamenda"). Each shows real postings, so add one only for a place and type
 * Zigex really has postings for: near-empty copies hurt the whole site.
 */
export type Landing = {
  path: string;
  kind: "internships" | "programs" | "events";
  /** Types of shared opportunities (other organisers') that belong here, when in Cameroon. */
  sharedTypes: string[];
  /** Only this town; null = the whole country. */
  town: string | null;
  title: string;
  h1: string;
  description: string;
  intro: string;
  guide: { title: string; text: string }[];
  faqs: Faq[];
};

export const LANDINGS: Landing[] = [
  {
    path: "/internships-in-bamenda",
    kind: "internships",
    sharedTypes: ["internship"],
    town: "Bamenda",
    title: "Internships in Bamenda: places to intern",
    h1: "Internships in Bamenda",
    description: "Looking for internship places in Bamenda? See companies that take interns, open internships and how to apply free on Zigex with one profile.",
    intro: "Find internship places in Bamenda, see which companies take interns, and apply online with one free profile instead of carrying letters from office to office.",
    guide: [
      { title: "Get your papers ready", text: "Most companies in Bamenda ask for a CV, an application letter and, if your school requires the internship, an introduction letter from your department. Scan them once and keep them on your phone." },
      { title: "Know your dates", text: "Ask your school when the internship starts, how many weeks it lasts and whether it must be validated with a logbook. Companies decide faster when you say this clearly." },
      { title: "Choose by what you'll do", text: "Read the description before applying: which tools you'll use, whether it's on site, hybrid or remote, and whether the company charges a training fee." },
      { title: "Apply early and to several", text: "Places fill up before the long holidays. Apply to more than one company and follow each reply on your Zigex dashboard." },
    ],
    faqs: [
      { q: "Where can I do an internship in Bamenda?", a: "Companies that post internships in Bamenda are listed on this page with what they have open. Create a free Zigex profile to apply and to be notified when a new company posts." },
      { q: "Are internships in Bamenda free?", a: "Some are free and some companies charge a training fee. On Zigex, any fee is shown before you apply." },
      { q: "Can I get a logbook for my school?", a: "Yes. Interns on Zigex write their work each day and download the finished logbook for their school." },
      { q: "Which fields have internships in Bamenda?", a: "Most postings on Zigex so far are in technology: software development, cybersecurity, embedded systems, design and AI. Companies in any field can post." },
    ],
  },
  {
    path: "/internships-in-cameroon",
    kind: "internships",
    sharedTypes: ["internship", "job"],
    town: null,
    title: "Internships in Cameroon for students",
    h1: "Internships in Cameroon",
    description: "Find student internships in Cameroon: on site, hybrid and remote. Apply with one free profile on Zigex and follow every reply.",
    intro: "On-site, hybrid and remote internships for students and recent graduates in Cameroon, from companies you can check before you apply.",
    guide: [
      { title: "Academic or professional?", text: "An academic internship counts towards your diploma and follows your school's dates. A professional one is for experience after school, and is usually longer." },
      { title: "Consider remote", text: "If there's nothing near you, hybrid and remote internships let you work for a company in another town." },
      { title: "Check the company", text: "Look for the blue verified badge: the Zigex team has checked that company. Never pay anyone outside the company's official instructions." },
    ],
    faqs: [
      { q: "How do I find an internship in Cameroon?", a: "Create a free profile on Zigex, search open internships, and apply. You can follow each application and be notified when new ones are posted." },
      { q: "Do I need experience?", a: "No. Most internships are meant for students. Show school projects and the skills you're learning." },
    ],
  },
  {
    path: "/training-programs-in-cameroon",
    kind: "programs",
    sharedTypes: ["program", "training"],
    town: null,
    title: "Training programs and bootcamps in Cameroon",
    h1: "Training programs in Cameroon",
    description: "Bootcamps and training programs in Bamenda and across Cameroon: coding, AI, design, embedded systems and more. Register on Zigex.",
    intro: "Bootcamps and short training programs in coding, AI, design, embedded systems and more, in Bamenda and online.",
    guide: [
      { title: "Compare before you pay", text: "Look at the length, what you'll build, whether it's online or on site, and the fee, which is shown on each program." },
      { title: "Ask about the certificate", text: "Check with the company what certificate you get at the end and what you must complete to receive it." },
    ],
    faqs: [
      { q: "Are there coding bootcamps in Bamenda?", a: "Yes. Companies in Bamenda run coding, AI, design and embedded systems bootcamps, and post them on Zigex." },
      { q: "Can I follow a program online?", a: "Many programs are remote or hybrid. Each one says so on its page." },
    ],
  },
  {
    path: "/events-in-cameroon",
    kind: "events",
    sharedTypes: ["conference", "competition"],
    town: null,
    title: "Student and tech events in Cameroon",
    h1: "Events in Cameroon",
    description: "Tech events, workshops and hackathons for students in Bamenda and across Cameroon. See what's on and reserve your place on Zigex.",
    intro: "Workshops, hackathons, talks and masterclasses for students and young professionals, in Bamenda, across Cameroon and online.",
    guide: [
      { title: "Reserve your place", text: "Many events have limited seats. RSVP on the event's page with your Zigex profile." },
      { title: "Use events to find internships", text: "Organisers often take interns. Introduce yourself, then apply when they post." },
    ],
    faqs: [
      { q: "Where can I find tech events in Bamenda?", a: "This page lists workshops, hackathons and tech events posted on Zigex, including those in Bamenda." },
      { q: "Are events free?", a: "Many are. When an event has a price, it's shown on its page." },
    ],
  },
];

export const landingFor = (path: string) => LANDINGS.find((l) => l.path === path)!;
