import type { Faq } from "@/lib/about-zigex";
import { faqLd, jsonLdScript } from "@/lib/seo";
import { landingSectionTitle } from "@/components/sections/landing/landing-ui";

/** Questions and answers, readable by visitors and (as FAQPage data) by search engines. */
export function FaqList({ faqs, title = "Common questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <section aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqLd(faqs))} />
      <h2 id="faq-title" className={landingSectionTitle}>{title}</h2>
      <dl className="mt-8 max-w-3xl divide-y divide-[#DCE5F5] border-y border-[#DCE5F5]">
        {faqs.map((f) => (
          <div key={f.q} className="py-5">
            <dt className="font-heading text-lg font-semibold text-[#0B1B3F]">{f.q}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-[#4A5670]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A grid of short titled texts (features, steps). */
export function TextGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i.title}>
          <h3 className="font-heading text-lg font-semibold text-[#0B1B3F]">{i.title}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-[#4A5670]">{i.text}</p>
        </li>
      ))}
    </ul>
  );
}
