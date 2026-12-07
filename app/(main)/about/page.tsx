import Link from "next/link";
import { SiteHeader } from "@/components/layout/public/SiteHeader";
import { FaqList, TextGrid } from "@/components/seo/FaqList";
import { landingButton, landingContainer, landingSectionTitle } from "@/components/sections/landing/landing-ui";
import { ABOUT_FAQS, COMPANY_FEATURES, FOUNDED, FOUNDER, STUDENT_FEATURES, TAGLINE } from "@/lib/about-zigex";
import { aboutPageLd, breadcrumbLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `About Zigex and its founder, ${FOUNDER.name}`,
  description: `${TAGLINE}. Zigex was founded in ${FOUNDED} in Bamenda, Cameroon, by ${FOUNDER.name}, a Computer Engineer.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(aboutPageLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd([{ name: "About Zigex", path: "/about" }]))} />
      <div className={`${landingContainer} space-y-16 pb-20 pt-12 sm:pt-16`}>
        <header>
          <p className="text-[15px] font-semibold text-[#155DFC]">About Zigex</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0B1B3F] sm:text-5xl">{TAGLINE}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4A5670]">
            Zigex is a career platform from Bamenda, Cameroon. Students use it to find internships, training programs and events and
            to follow them through to the finished logbook. Companies use it to find that talent and to run everything after: applicants,
            attendance, tasks, reports and finances.
          </p>
        </header>

        <section aria-labelledby="students-title">
          <h2 id="students-title" className={landingSectionTitle}>For students</h2>
          <TextGrid items={STUDENT_FEATURES} />
        </section>

        <section aria-labelledby="companies-title">
          <h2 id="companies-title" className={landingSectionTitle}>For companies</h2>
          <TextGrid items={COMPANY_FEATURES} />
        </section>

        <section id="founder" aria-labelledby="founder-title" className="scroll-mt-24 rounded-3xl bg-[#F3F7FF] p-6 ring-1 ring-[#DCE5F5] sm:p-10">
          <h2 id="founder-title" className={landingSectionTitle}>The founder</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#4A5670]">
            <strong className="font-semibold text-[#0B1B3F]">{FOUNDER.name}</strong> is the founder of Zigex and a Computer Engineer from
            Bamenda, Cameroon. Zigex began in {FOUNDED}, to bridge the gap between talent and real world opportunities.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-[#155DFC]">
            <Link href={FOUNDER.profilePath} className="hover:underline">Zigex profile</Link>
            <a href={FOUNDER.links[0]} target="_blank" rel="me noopener noreferrer" className="hover:underline">LinkedIn</a>
            <a href={FOUNDER.links[1]} target="_blank" rel="me noopener noreferrer" className="hover:underline">GitHub</a>
          </p>
        </section>

        <FaqList faqs={ABOUT_FAQS} title="Questions about Zigex" />

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/sign-up" className={landingButton("primary", "lg")}>Create your free account</Link>
          <Link href="/for-companies" className={landingButton("secondary", "lg")}>Zigex for companies</Link>
        </div>
      </div>
    </div>
  );
}
