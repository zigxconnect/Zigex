import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ADMIN_APP_URL } from "@/lib/app-urls";
import { displayL, eyebrow, landingButton, landingContainer } from "./landing-ui";

// The second audience gets its own clear path (like Wellfound's
// "I'm looking to hire"), leading to the company portal.
const POINTS = [
  { title: "Post for free", text: "Internships, training programs and events, seen by students across Cameroon." },
  { title: "Review in one place", text: "Review applicants and schedule interviews from one dashboard." },
  { title: "Run the internship", text: "Track your interns' attendance and daily logs, and reply to their reports." },
];

export function ForCompaniesSection() {
  return (
    <section id="companies" aria-labelledby="companies-title" data-reveal-circle className="overflow-x-clip bg-lp-ink py-20 text-white sm:py-28 scroll-mt-20">
      <div className={`${landingContainer} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-6">
          <p className={`${eyebrow} text-lp-sun`}>For companies</p>
          <h2 id="companies-title" data-split className={`${displayL} mt-3`}>
            Hiring interns? Find them on Zigex.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-lp-sky">
            Reach motivated students in Bamenda and across Cameroon, and manage the whole internship from one dashboard.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={`${ADMIN_APP_URL}/company/sign-up`} data-magnetic className={landingButton("onBlue", "lg")}>
              Post an opportunity
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`${ADMIN_APP_URL}/sign-in`} className={landingButton("outlineOnBlue", "lg")}>
              Company sign in
            </Link>
          </div>
        </div>

        <ul className="border-t border-white/15 lg:col-span-5 lg:col-start-8 lg:self-end">
          {POINTS.map((point) => (
            <li key={point.title} data-point className="border-b border-white/15 py-6">
              <h3 className="font-heading text-xl font-bold">{point.title}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-lp-sky">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ForCompaniesSection;
