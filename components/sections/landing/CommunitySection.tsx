import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { displayL, landingButton, landingContainer } from "./landing-ui";

const WORDMARK = "Zigex".split("");

/**
 * Closing call to action on a blue field, ending in the name set as large as
 * the screen allows (the way Handshake closes its page). LandingMotion lifts
 * the letters out of the floor as you scroll; under a mouse they jump.
 */
const CommunitySection = () => {
  return (
    <section aria-labelledby="final-cta-title" className="bg-lp-mist">
      <div className="overflow-hidden rounded-t-[32px] bg-lp-blue text-white">
        <div className={`${landingContainer} grid gap-8 pt-20 sm:pt-28 lg:grid-cols-12 lg:items-end`}>
          <h2 id="final-cta-title" data-split className={`${displayL} lg:col-span-7`}>
            Your first internship starts with a profile.
          </h2>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-sm text-lg leading-relaxed">It&apos;s free for students and takes two minutes.</p>
            <Link href="/sign-up" data-magnetic className={`${landingButton("onBlue", "lg")} mt-6`}>
              Create your free account
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        {/* The wordmark is decoration; the brand name is already in the header and footer. */}
        <p
          aria-hidden="true"
          data-wordmark
          className="mt-12 flex select-none justify-center overflow-hidden font-display text-[clamp(6rem,30vw,26rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white/95 sm:mt-16 [margin-bottom:-0.08em]"
        >
          {WORDMARK.map((letter, i) => (
            <span key={i} data-letter className="inline-block">
              {letter}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default CommunitySection;
