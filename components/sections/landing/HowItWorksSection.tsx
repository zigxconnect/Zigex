import Image from "next/image";
import { displayL, eyebrow, landingContainer } from "./landing-ui";

// A real sequence, so it is numbered: this is the path every student takes.
const STEPS = [
  {
    title: "Create your profile",
    text: "Add your school, skills and CV once. Every application uses the same profile, so you never retype it.",
  },
  {
    title: "Apply in a few taps",
    text: "Pick an internship, program or event and apply. Follow each application's status from your dashboard.",
  },
  {
    title: "Learn on the job",
    text: "Check in, log your daily work, get feedback from your supervisor and download your logbook when you finish.",
  },
];

/**
 * Numbered rows with large numerals, separated by rules (DESIGN.md), next to
 * a phone showing the real app. On scroll the phone tilts and, at step 2,
 * the opportunities list wipes over to an opportunity page (LandingMotion).
 */
export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="overflow-x-clip bg-lp-mist py-20 sm:py-28 scroll-mt-20">
      <div className={`${landingContainer} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className={`${eyebrow} text-lp-blue`}>How it works</p>
            <h2 id="how-title" data-split className={`${displayL} mt-3 text-lp-ink`}>
              From sign-up to your first day
            </h2>
            <Phone />
          </div>
        </div>

        <ol className="border-t border-lp-ink/15 lg:col-span-7">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              data-step={index + 1}
              className="grid grid-cols-[4.75rem_1fr] gap-x-5 border-b border-lp-ink/15 py-8 sm:grid-cols-[7.5rem_1fr] sm:gap-x-8 sm:py-10 lg:py-16"
            >
              <span data-step-num aria-hidden="true" className="font-display text-[clamp(3.5rem,8vw,6rem)] leading-[0.85] text-lp-blue">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div data-step-body className="self-center">
                <h3 className="font-heading text-2xl font-bold text-lp-ink sm:text-[1.75rem]">{step.title}</h3>
                <p className="mt-2 max-w-md text-base leading-relaxed text-lp-slate sm:text-lg">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A phone frame around two real screenshots of the app, stacked. */
function Phone() {
  const screen = "absolute inset-0 h-full w-full object-cover object-top";
  return (
    <div className="mt-10 hidden justify-center sm:flex lg:justify-start">
      <div data-phone className="relative w-[220px] rounded-[38px] bg-lp-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(11,27,63,0.55)] lg:w-[210px]">
        <div className="relative aspect-[780/1688] overflow-hidden rounded-[30px] bg-white">
          <Image src="/screenshots/explore.webp" alt="The Zigex opportunities list on a phone" fill sizes="250px" className={screen} />
          <Image
            data-phone-screen="apply"
            src="/screenshots/opportunity.webp"
            alt="An opportunity page on Zigex with the apply button"
            fill
            sizes="250px"
            className={screen}
            style={{ clipPath: "inset(0 0 0 0)" }}
          />
        </div>
        <span aria-hidden="true" className="absolute left-1/2 top-4 h-1.5 w-14 -translate-x-1/2 rounded-full bg-lp-ink/80" />
      </div>
    </div>
  );
}

export default HowItWorksSection;
