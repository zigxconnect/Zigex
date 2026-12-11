import { ChevronDown } from "lucide-react";
import { displayL, eyebrow, landingContainer } from "./landing-ui";

// Answers to what students ask before signing up. <details> works without
// JavaScript and is keyboard and screen-reader accessible by default.
// TODO(content): confirm these answers with the team.
const FAQS = [
  {
    q: "Is Zigex free for students?",
    a: "Yes. Creating an account and applying is free. Some programs and internships charge a fee; when they do, it's shown clearly before you apply, and you pay the company directly, never Zigex.",
  },
  {
    q: "Who can apply?",
    a: "Any student or recent graduate aged 18 or over. Most opportunities are in Bamenda and across Cameroon, and some are remote.",
  },
  {
    q: "How do I know a company is real?",
    a: "Companies with a blue verified badge have been checked by the Zigex team. If anything about an opportunity looks wrong, or someone asks you to pay outside the company's official instructions, tell us at zigexconnect.com@gmail.com.",
  },
  {
    q: "Do I get a certificate?",
    a: "Internships and programs end with a certificate of completion, and you can download your logbook of daily work.",
  },
  {
    q: "Can I use Zigex on my phone?",
    a: "Yes. Zigex works in any phone browser. To get it on your home screen like an app, use \"Install the app\" in Settings, or on iPhone tap Share, then Add to Home Screen.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" data-faq className="bg-lp-mist py-20 sm:py-28 scroll-mt-20">
      <div className={`${landingContainer} grid gap-10 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-5">
          <p className={`${eyebrow} text-lp-blue`}>FAQ</p>
          <h2 id="faq-title" data-split className={`${displayL} mt-3 text-lp-ink`}>Questions students ask</h2>
        </div>

        <div className="divide-y divide-lp-ink/15 border-y border-lp-ink/15 lg:col-span-7">
          {FAQS.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading text-lg font-bold text-lp-ink sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lp-blue [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-lp-blue transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-6 pr-9 text-base leading-relaxed text-lp-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
