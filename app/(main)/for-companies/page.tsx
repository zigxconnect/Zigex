import Link from "next/link";
import { SiteHeader } from "@/components/layout/public/SiteHeader";
import { FaqList, TextGrid } from "@/components/seo/FaqList";
import { landingButton, landingContainer, landingSectionTitle } from "@/components/sections/landing/landing-ui";
import { COMPANY_FEATURES, type Faq } from "@/lib/about-zigex";
import { ADMIN_APP_URL } from "@/lib/app-urls";
import { breadcrumbLd, companySoftwareLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Internship management software in Cameroon",
  description: "Manage interns and trainees in Cameroon: fee tracking and receipts, QR attendance, supervisors, reports and recruitment. Register your company free.",
  path: "/for-companies",
});

const FOR_WHOM = [
  { title: "Training centres and academies", text: "Run bootcamps and paid internships without Excel: who registered, who came, who has paid and who still owes." },
  { title: "Companies and startups", text: "Find interns in Bamenda and across Cameroon, choose the best fits, and hand each group to a supervisor." },
  { title: "NGOs and event organisers", text: "Publish programs and events to students, take registrations, and keep everyone informed in one place." },
];

const FAQS: Faq[] = [
  { q: "What is internship management software?", a: "It replaces the spreadsheets, notebooks and WhatsApp groups used to run internships. On Zigex that means applications, supervisors, attendance, tasks, reports and fees in one place." },
  { q: "How can a training centre track student fees?", a: "Set what each participant pays, then record payments as they come. Zigex shows who has settled, who is behind and the total still owed, issues numbered receipts, and exports to Excel." },
  { q: "How do I track interns' attendance?", a: "Show a QR code for interns to scan, let them check in by phone and compare their location with your office, or have a supervisor mark the register. You can export the result." },
  { q: "How do I find interns in Bamenda?", a: "Register your company on Zigex, wait for the Zigex team to verify it, then post an internship. Students apply with their profile and you review them in one inbox." },
  { q: "Does it cost anything to post?", a: "No. Posting internships, programs and events on Zigex is free." },
  { q: "Can I manage internship fees on Zigex?", a: "Yes. The Finance section shows what each intern owes and has paid, with receipts, payment plans, expenses, PIN-protected changes, an audit trail and Excel or CSV export." },
  { q: "Why does Zigex check companies first?", a: "To protect students. New companies are reviewed by the Zigex team before they can post." },
];

export default function ForCompaniesPage() {
  return (
    <div className="bg-white">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd([{ name: "For companies", path: "/for-companies" }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(companySoftwareLd(COMPANY_FEATURES))} />
      <div className={`${landingContainer} space-y-16 pb-20 pt-12 sm:pt-16`}>
        <header>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0B1B3F] sm:text-5xl">Internship and training management software for Cameroon</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4A5670]">
            Find interns in Bamenda and across Cameroon, then manage attendance, supervisors, reports and fees in one place, instead of Excel and WhatsApp groups.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={`${ADMIN_APP_URL}/company/sign-up`} className={landingButton("primary", "lg")}>Register your company</Link>
            <Link href={`${ADMIN_APP_URL}/sign-in`} className={landingButton("secondary", "lg")}>Company sign in</Link>
          </div>
        </header>
        <section aria-labelledby="for-title">
          <h2 id="for-title" className={landingSectionTitle}>Who uses it</h2>
          <TextGrid items={FOR_WHOM} />
        </section>
        <section aria-labelledby="features-title">
          <h2 id="features-title" className={landingSectionTitle}>What you get</h2>
          <TextGrid items={COMPANY_FEATURES} />
        </section>
        <FaqList faqs={FAQS} />
        <p className="text-[15px]">
          <Link href="/how-to-manage-interns" className="font-semibold text-[#155DFC] hover:underline">Guide: how to manage interns</Link>
        </p>
      </div>
    </div>
  );
}
