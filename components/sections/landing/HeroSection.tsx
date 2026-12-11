import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { displayXl, landingButton, landingContainer } from "./landing-ui";
import { FestiveHeroNote } from "@/components/festive/FestiveHeroNote";
import { Sticker } from "./Sticker";
import { STUDENT_COUNT } from "@/lib/about-zigex";
import styles from "./landing.module.css";

// Real Zigex students, the strongest proof the page has; it leads the visual.
const HERO_PHOTO = "/images/students-hero.webp";
const SLICES = 5;

/**
 * The hero: one brand-blue field with the promise set very large (DESIGN.md).
 * Server-rendered and complete without JavaScript. The data-* hooks are what
 * LandingMotion animates: the headline letters rise, the yellow mark wipes
 * in, blue slices lift off the photo, the sticker spins in.
 */
const HeroSection = ({ card }: { card?: React.ReactNode }) => {
  return (
    <section aria-labelledby="hero-title" data-hero className="relative bg-white">
      <div className="relative overflow-hidden rounded-b-[32px] bg-lp-blue text-white">
        <div className={`${landingContainer} relative grid gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-14`}>
          <div data-hero-copy className="lg:col-span-7">
            <FestiveHeroNote />
            <h1 id="hero-title" data-hero-title className={`${displayXl} ${styles.heroHide}`}>
              Get real work experience before you{" "}
              {/* The one accent mark on the page. */}
              <span data-hero-mark className="inline-block bg-lp-sun px-[0.08em] text-lp-ink">graduate.</span>
            </h1>

            <p data-hero-fade className={`${styles.heroHide} mt-8 max-w-xl text-lg leading-relaxed text-white sm:text-xl`}>
              Apply to internships, join training programs and attend events from verified companies in Bamenda
              and across Cameroon. One profile for every opportunity.
            </p>

            <div data-hero-fade className={`${styles.heroHide} mt-9 flex flex-col gap-3 sm:flex-row`}>
              <Link href="/sign-up" data-magnetic className={landingButton("onBlue", "lg")}>
                Create your free account
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/feed" data-magnetic className={landingButton("outlineOnBlue", "lg")}>
                Browse opportunities
              </Link>
            </div>

            <p data-hero-fade className={`${styles.heroHide} mt-6 flex items-center gap-2 text-[15px] text-white`}>
              <CheckCircle2 className="h-5 w-5 shrink-0 text-lp-sun" aria-hidden="true" />
              Free for students. {STUDENT_COUNT} students already on Zigex.
            </p>
          </div>

          {/* Visual: the student photo, the sticker, and one real opportunity. */}
          <div data-hero-visual className="relative self-end lg:col-span-5">
            <div className="relative overflow-hidden rounded-[20px] ring-1 ring-white/20">
              <Image
                data-hero-photo
                src={HERO_PHOTO}
                alt="Three Zigex students in blue Zigex T-shirts"
                width={1200}
                height={900}
                priority
                sizes="(min-width: 1024px) 460px, 100vw"
                className="aspect-[4/3] h-auto w-full object-cover sm:aspect-[16/10] lg:aspect-[4/5]"
              />
              {/* Intro only: panels that lift off one by one to reveal the photo. */}
              <div aria-hidden="true" className={`${styles.slices} absolute inset-0`}>
                {Array.from({ length: SLICES }, (_, i) => (
                  <span key={i} data-hero-slice className="h-full flex-1 bg-lp-blue" />
                ))}
              </div>
            </div>
            <Sticker className={`${styles.heroHide} absolute -right-2 -top-10 h-28 w-28 sm:-right-6 sm:h-32 sm:w-32 lg:-left-14 lg:right-auto lg:top-8`} />

            {/* A real open opportunity (streamed in by the page). */}
            {card}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
