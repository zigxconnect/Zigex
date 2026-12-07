import Link from "next/link";
import { SiteHeader } from "@/components/layout/public/SiteHeader";
import { FaqList, TextGrid } from "@/components/seo/FaqList";
import { landingButton, landingContainer, landingSectionTitle } from "@/components/sections/landing/landing-ui";
import { COMPANY_FEATURES, type Faq } from "@/lib/about-zigex";
import { ADMIN_APP_URL } from "@/lib/app-urls";
import { breadcrumbLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Internship management system for companies in Cameroon",
  description: "Hire and manage interns on Zigex: applicants with AI scoring, attendance, tasks, reports, finance and team roles. Free to post in Cameroon.",
  path: "/for-companies",
});

const FAQS: Faq[] = [
  { q: "How do I find interns in Bamenda?", a: "Register your company on Zigex, wait for the Zigex team to verify it, then post an internship. Students apply with their profile and you review them in one inbox." },
  { q: "Does it cost anything to post?", a: "No. Posting internships, programs and events on Zigex is free." },
  { q: "Can I manage internship fees on Zigex?", a: "Yes. The Finance section shows what each intern owes and has paid, and records expenses and PIN-protected withdrawals with an audit trail and CSV export." },
  { q: "Why does Zigex check companies first?", a: "To protect students. New companies are reviewed by the Zigex team before they can post." },
];

export default function ForCompaniesPage() {
  return (
    <div className="bg-white">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd([{ name: "For companies", path: "/for-companies" }]))} />
      <div className={`${landingContainer} space-y-16 pb-20 pt-12 sm:pt-16`}>
        <header>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0B1B3F] sm:text-5xl">Find interns and manage the whole internship</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4A5670]">
            Reach students in Bamenda and across Cameroon, then run applications, attendance, tasks, reports and finances from one dashboard.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={`${ADMIN_APP_URL}/company/sign-up`} className={landingButton("primary", "lg")}>Register your company</Link>
            <Link href={`${ADMIN_APP_URL}/sign-in`} className={landingButton("secondary", "lg")}>Company sign in</Link>
          </div>
        </header>
        <section aria-labelledby="features-title">
          <h2 id="features-title" className={landingSectionTitle}>What you get</h2>
          <TextGrid items={COMPANY_FEATURES} />
        </section>
        <FaqList faqs={FAQS} />
      </div>
    </div>
  );
}
