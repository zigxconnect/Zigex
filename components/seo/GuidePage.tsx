import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/public/SiteHeader";
import { landingButton, landingContainer, landingSectionTitle } from "@/components/sections/landing/landing-ui";
import { ADMIN_APP_URL } from "@/lib/app-urls";
import { articleLd, breadcrumbLd, jsonLdScript, pageMetadata } from "@/lib/seo";
import { guideFor } from "@/lib/seo-guides";
import { FaqList, TextGrid } from "./FaqList";

export const guideMetadata = (path: string): Metadata => {
  const g = guideFor(path);
  return pageMetadata({ title: g.title, description: g.description, path, type: "article" });
};

/** A guide: the short answer first, then the steps, a comparison and questions. */
export function GuidePage({ path }: { path: string }) {
  const g = guideFor(path);
  const student = g.audience === "students";
  return (
    <div className="bg-white">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleLd(g))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd([{ name: g.h1, path }]))} />
      <article className={`${landingContainer} space-y-14 pb-20 pt-12 sm:pt-16`}>
        <header>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0B1B3F] sm:text-5xl">{g.h1}</h1>
          <p className="mt-3 text-sm text-[#4A5670]">
            By Zigex, updated <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#0B1B3F]">{g.answer}</p>
        </header>
        <section aria-labelledby="steps-title">
          <h2 id="steps-title" className={landingSectionTitle}>Step by step</h2>
          <TextGrid items={g.sections} />
        </section>
        <section aria-labelledby="table-title">
          <h2 id="table-title" className={landingSectionTitle}>{g.table.caption}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-[#DCE5F5]" tabIndex={0} role="region" aria-labelledby="table-title">
            <table className="w-full min-w-[36rem] text-left text-[15px]">
              <thead className="bg-[#F3F7FF] text-[#0B1B3F]">
                <tr>{g.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5F5] text-[#4A5670]">
                {g.table.rows.map(([first, ...rest]) => (
                  <tr key={first}>
                    <th scope="row" className="px-4 py-3 font-semibold text-[#0B1B3F]">{first}</th>
                    {rest.map((c, i) => <td key={i} className="px-4 py-3">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <FaqList faqs={g.faqs} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={student ? "/sign-up" : `${ADMIN_APP_URL}/company/sign-up`} className={landingButton("primary", "lg")}>{student ? "Create your free account" : "Register your company"}</Link>
          <Link href={student ? "/internships-in-cameroon" : "/for-companies"} className={landingButton("secondary", "lg")}>{student ? "Internships in Cameroon" : "Zigex for companies"}</Link>
        </div>
      </article>
    </div>
  );
}
