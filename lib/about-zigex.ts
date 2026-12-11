/**
 * Who Zigex is, in one place: the pages, search tags, structured data and
 * share images all read it, so Google never sees two versions.
 */
export const TAGLINE = "Bridging the gap between talent and real world opportunities";
export const FOUNDED = "2024";
/** Students on Zigex, as the team publishes it (December 2026). Update here only. */
export const STUDENT_COUNT = "800+";

export const FOUNDER = {
  name: "Mazwewoh John Brindi",
  jobTitle: "Founder and Computer Engineer",
  /** Public Zigex profile. */
  profilePath: "/profile/John_Brindi",
  links: ["https://www.linkedin.com/in/mazwewohjohnbrindi/", "https://github.com/johnbrindi"],
};

/** For search engines only (search descriptions and structured data): never shown on a page. */
export const FOUNDER_SENTENCE = `Zigex was founded in ${FOUNDED} by ${FOUNDER.name}, a Computer Engineer.`;

export const STUDENT_FEATURES = [
  { title: "Internships, programs and events", text: "Search what's open in Bamenda and across Cameroon, plus fellowships, summits, hackathons and remote opportunities." },
  { title: "One free profile", text: "Add your school, skills and CV once and use them for every application. Make it public and companies can find you." },
  { title: "Application tracking", text: "See whether each application is waiting, accepted or closed, and get notified when a company replies." },
  { title: "Internship workspace", text: "Check in, receive tasks, see your supervisor's weekly marks and keep in touch with your internship in one place." },
  { title: "Digital logbook", text: "Write what you did each day and download the finished logbook for your school." },
  { title: "AI career help", text: "Weekly picks that match your profile, and an AI assistant to ask about careers and opportunities." },
];

export const COMPANY_FEATURES = [
  { title: "Internship fee and payment tracking", text: "A ledger shows what each intern or trainee agreed to pay, has paid and still owes, by program and cohort. Numbered receipts, payment plans, import of old payments, and Excel or CSV export." },
  { title: "Attendance by QR code and location", text: "Interns scan a code or check in on their phone, and you can compare that with your office on a map. See any day's register, correct it with a reason, and export it for schools." },
  { title: "Supervisors", text: "Give each group of interns a supervisor with their own sign-in. They mark attendance, give tasks and review daily reports, without seeing payments." },
  { title: "Tasks, marks and intern reports", text: "Give work, mark it every week and print a performance report for the intern's school." },
  { title: "Expenses and financial control", text: "Record expenses and withdrawals, see your balance and the last 12 months, and protect changes with a PIN. An audit trail shows who did what." },
  { title: "Post for free", text: "Publish internships, training programs and events, and share other opportunities, once the Zigex team has verified your company." },
  { title: "Applicant management with AI", text: "Review applicants in one inbox, see an AI score of how well each one fits, message them, and send welcome and onboarding emails." },
  { title: "Team roles", text: "Invite colleagues as admin, manager, content editor, recruiter or viewer, so nobody shares a password." },
  { title: "Analytics", text: "See where applicants study, how fast you answer and how your opportunities perform." },
];

export type Faq = { q: string; a: string };

export const ABOUT_FAQS: Faq[] = [
  { q: "What is Zigex?", a: `Zigex is a Cameroonian career platform that connects students and young talent with internships, training programs, events and other opportunities, and gives companies the tools to run them. Its tagline is "${TAGLINE}".` },
  { q: "When was Zigex founded?", a: `Zigex was founded in ${FOUNDED} in Bamenda, Cameroon.` },
  { q: "Where is Zigex based?", a: "Zigex is based at Mawa, Mile 6 Nkwen, Bamenda, in the North West Region of Cameroon. Opportunities cover the whole country, and some are remote or abroad." },
  { q: "Is Zigex free?", a: "Creating a student account and applying is free, and companies post for free. Some programs and internships charge their own fee, which is shown before you apply." },
  { q: "What can companies do on Zigex?", a: "Companies post internships, programs and events, review applicants with AI scoring, track interns' attendance, give tasks and weekly marks, manage fees and expenses, and invite their team with different roles." },
];
