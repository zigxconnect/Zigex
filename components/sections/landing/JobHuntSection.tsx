import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { displayL, eyebrow, landingContainer } from "./landing-ui";
import {
  EventsIllustration,
  InternshipIllustration,
  RemoteIllustration,
  TrainingIllustration,
} from "./illustrations/JobHuntIllustrations";
import styles from "./landing.module.css";

// What students can find, each linking to its existing guide page. Copy
// sticks to what Zigex lists (lib/about-zigex.ts STUDENT_FEATURES).
const PANELS = [
  {
    word: "Internships",
    text: "Real work at companies in Bamenda and across Cameroon, paid and unpaid, with a workspace for your daily logbook.",
    href: "/internships-in-cameroon",
    cta: "Internships in Cameroon",
    Art: InternshipIllustration,
    tone: "bg-lp-blue text-white",
    ctaTone: "text-white",
  },
  {
    word: "Training",
    text: "Bootcamps and training programs that teach the skills companies ask for, from design to code.",
    href: "/training-programs-in-cameroon",
    cta: "Training programs",
    Art: TrainingIllustration,
    tone: "bg-lp-sun text-lp-ink",
    ctaTone: "text-lp-ink",
  },
  {
    word: "Events",
    text: "Hackathons, summits and meetups. Show up, meet the people hiring and get noticed.",
    href: "/events-in-cameroon",
    cta: "Events in Cameroon",
    Art: EventsIllustration,
    tone: "bg-lp-ink text-white",
    ctaTone: "text-white",
    // Ink outlines vanish on ink: a blue spotlight behind the art.
    spotlight: true,
  },
  {
    word: "Remote & abroad",
    text: "Fellowships, summits and remote roles you can join from anywhere in Cameroon.",
    href: "/feed",
    cta: "Browse all opportunities",
    Art: RemoteIllustration,
    tone: "bg-lp-mist text-lp-ink ring-1 ring-inset ring-lp-line",
    ctaTone: "text-lp-blue",
  },
];

/**
 * "The job hunt, sorted": four big illustrated panels. Without motion they
 * stack (phone) or sit in a 2 x 2 grid (desktop). With motion on a desktop,
 * LandingMotion pins the section and scrolls the panels sideways, and the
 * illustrations float, draw and pop as each panel slides in.
 */
export function JobHuntSection() {
  return (
    <section id="explore" aria-labelledby="hunt-title" data-hunt className="bg-white pt-20 sm:pt-28">
      <div className={`${landingContainer} mb-10 grid gap-6 lg:mb-0 lg:grid-cols-12 lg:items-end`}>
        <div className="lg:col-span-8">
          <p className={`${eyebrow} text-lp-blue`}>What you&apos;ll find</p>
          <h2 id="hunt-title" data-split className={`${displayL} mt-3 text-lp-ink`}>
            The job hunt, sorted.
          </h2>
        </div>
        <p className="text-lg leading-relaxed text-lp-slate lg:col-span-4">
          Everything that gets you from classroom to first job, in one place.
        </p>
      </div>

      <div data-hunt-pin className={styles.huntPin}>
        <ul data-hunt-track className={`${styles.huntTrack} ${landingContainer}`}>
          {PANELS.map(({ word, text, href, cta, Art, tone, ctaTone, spotlight }, i) => (
            <li key={word} data-hunt-panel className={`${styles.huntPanel} ${tone} relative grid overflow-hidden rounded-[32px] p-7 sm:p-10 md:grid-cols-2 md:items-center md:gap-6`}>
              <div className="relative z-10">
                <p className="font-display text-xl opacity-80" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")} / {String(PANELS.length).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-[clamp(2.75rem,6vw,5.5rem)] uppercase leading-[0.9]">{word}</h3>
                <p className="mt-5 max-w-sm text-base leading-relaxed sm:text-lg">{text}</p>
                <Link
                  href={href}
                  className={`${ctaTone} mt-7 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent`}
                >
                  {cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div data-hunt-art className="relative mx-auto mt-6 w-full max-w-[420px] md:mt-0">
                {spotlight && <span aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lp-blue" />}
                <Art className="relative h-auto w-full overflow-visible" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
