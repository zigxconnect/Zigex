import type { Faq } from "@/lib/about-zigex";

/**
 * Guides that answer a whole question on one page, for people and for the AI
 * assistants that quote them. `answer` must make sense on its own. Keep them
 * honest: name other ways too, and say only what Zigex really does.
 */
export type Guide = {
  path: string;
  audience: "students" | "companies";
  title: string;
  description: string;
  h1: string;
  answer: string;
  sections: { title: string; text: string }[];
  table: { caption: string; head: string[]; rows: string[][] };
  faqs: Faq[];
  updated: string;
};

export const GUIDES: Guide[] = [
  {
    path: "/how-to-find-an-internship-in-cameroon",
    audience: "students",
    title: "How to find an internship in Cameroon (students)",
    description: "A step-by-step guide for students in Cameroon: where to look for an internship, which papers to prepare, when to apply and how to avoid scams.",
    h1: "How to find an internship in Cameroon",
    answer: "To find an internship in Cameroon, prepare a CV, an application letter and your school's introduction letter, then apply to several companies two to three months before your internship starts. Look in three places: companies you can visit, your department and classmates, and online. Zigex (zigexconnect.com) is a free platform from Bamenda where students apply to internships, training programs and events with one profile.",
    sections: [
      { title: "1. Ask your school first", text: "Find out the dates, how many weeks are required, and whether your department gives an introduction letter or keeps a list of companies that took interns before." },
      { title: "2. Prepare three papers", text: "A one-page CV, a short application letter that says what you study and your dates, and the introduction letter from your school. Keep scans on your phone." },
      { title: "3. List ten companies", text: "Include small ones. Banks and telecoms get the most requests; local tech companies, NGOs, hospitals, workshops and training centres often have more room." },
      { title: "4. Apply in person and online", text: "Drop your file at nearby offices, and apply online for the rest. On Zigex you fill in one profile and see whether each application is waiting, accepted or closed." },
      { title: "5. Follow up after a week", text: "Call or visit politely. Many companies simply forget, and the student who returns is often the one they take." },
      { title: "6. Check before you pay", text: "Some companies charge a training fee, which is normal if they say it clearly. Be careful of anyone who asks for money only to submit your application." },
    ],
    table: {
      caption: "Where to look",
      head: ["Where", "Good for", "Watch out for"],
      rows: [
        ["Visiting companies", "Companies in your own town", "Takes time and transport"],
        ["Your department and seniors", "Places that already know your school", "Few places, and they go early"],
        ["WhatsApp and Facebook groups", "Fast news", "Scams, and posts that get lost"],
        ["LinkedIn", "Larger companies and remote work", "Few small local companies"],
        ["Zigex", "Students in Bamenda and Cameroon: internships, programs and events, applied to with one profile", "New places open through the year, so some weeks have few"],
      ],
    },
    faqs: [
      { q: "When should I apply for an internship in Cameroon?", a: "Two to three months before it starts. Places fill up before the long holidays and before the school internship period early in the year." },
      { q: "Can I do an internship without experience?", a: "Yes. Most academic internships expect none. Mention school projects and what you want to learn." },
      { q: "Are internships in Cameroon paid?", a: "Many academic internships are unpaid, and some companies charge a training fee. Ask before you accept. On Zigex, any fee is shown before you apply." },
      { q: "Is Zigex free for students?", a: "Yes. Creating a profile and applying are free. Some programs have their own fee, shown before you apply." },
    ],
    updated: "2026-12-07",
  },
  {
    path: "/how-to-manage-interns",
    audience: "companies",
    title: "How to manage interns: guide and tools for Cameroon",
    description: "How companies and training centres in Cameroon can manage interns: selection, supervisors, attendance, fees and reports. Compare Excel, WhatsApp and Zigex.",
    h1: "How to manage interns in a company or training centre",
    answer: "To manage interns well, give every intern a supervisor, a start and end date, weekly tasks, a daily attendance record and, if you charge a fee, a payment record. With a few interns a notebook or Excel is enough. With many, use internship management software. Zigex (company.zigexconnect.com), made in Bamenda, Cameroon, covers applications, supervisors, QR attendance, tasks, fee tracking with receipts, and printed reports.",
    sections: [
      { title: "1. Choose on purpose", text: "Write what the intern will do and which skills help. Ask everyone the same questions so that you can compare." },
      { title: "2. One supervisor each", text: "An intern with no named supervisor learns little. Ten to fifteen per supervisor is a sensible limit." },
      { title: "3. Record attendance daily", text: "Schools ask for it. A paper register works until somebody loses it; a QR code that interns scan takes seconds." },
      { title: "4. Give weekly tasks and marks", text: "One clear task and one mark a week make the final report easy to write." },
      { title: "5. Keep money records", text: "If you charge a training fee, write down what was agreed, what was paid, when, and give a receipt. Most disputes come from missing receipts." },
      { title: "6. Finish with a report", text: "Attendance, tasks, marks and a short comment. Students need it for their school." },
    ],
    table: {
      caption: "Excel, WhatsApp or software?",
      head: ["What you need", "Excel and paper", "WhatsApp", "Zigex"],
      rows: [
        ["Receive applications", "By hand", "Messages get lost", "One inbox, with AI scoring"],
        ["Attendance", "Paper register", "No", "QR code, phone or supervisor"],
        ["Fees and receipts", "Possible, easy to get wrong", "No", "Ledger, numbered receipts, Excel export"],
        ["Supervisors", "No", "Group chats", "Own sign-in, only their interns"],
        ["Report for the school", "Written by hand", "No", "Printed from what was recorded"],
        ["Best for", "Fewer than about 10 interns", "Quick messages", "Many interns, several supervisors, or paid training"],
      ],
    },
    faqs: [
      { q: "What is the best internship management software in Cameroon?", a: "It depends on your size. For a few interns, Excel is enough. Zigex is built in Cameroon for companies and training centres with many interns: it combines recruitment, QR attendance, supervisors, fees in XAF and school reports." },
      { q: "How can a training centre know who has not paid?", a: "Record what each trainee agreed to pay and each payment. Zigex then shows who has settled, who is behind and the total still owed, by program." },
      { q: "How much does Zigex cost for companies?", a: "Registering and posting are free today. Zigex checks each new company before it can post." },
    ],
    updated: "2026-12-07",
  },
];

export const guideFor = (path: string) => GUIDES.find((g) => g.path === path)!;
