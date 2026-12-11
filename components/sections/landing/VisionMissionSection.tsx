import { FOUNDED } from "@/lib/about-zigex";
import { eyebrow, landingContainer } from "./landing-ui";

/**
 * About: the mission set as one large statement, the vision beside it.
 * Text only, so it reads like an editorial pull quote rather than a card.
 */
export const VisionMissionSection = () => {
  return (
    <section id="mission" aria-labelledby="about-title" className="bg-white py-20 sm:py-28 scroll-mt-20">
      <div className={`${landingContainer} grid gap-10 lg:grid-cols-12 lg:gap-8`}>
        <h2 id="about-title" className={`${eyebrow} text-lp-blue lg:col-span-3 lg:pt-3`}>
          Why Zigex exists
        </h2>
        <div className="lg:col-span-9">
          <p data-scrub-words className="font-heading text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-lp-ink">
            We bridge the gap between education and industry, so students launch meaningful careers and companies
            discover exceptional <span className="text-lp-blue">local talent.</span>
          </p>
          <div className="mt-10 grid gap-8 border-t border-lp-line pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-heading text-lg font-bold text-lp-ink">Our vision</h3>
              <p className="mt-2 text-base leading-relaxed text-lp-slate">
                Every aspiring talent in Bamenda and beyond has direct access to the opportunities that shape the future.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-lp-ink">Built in Bamenda</h3>
              <p className="mt-2 text-base leading-relaxed text-lp-slate">
                Zigex was founded in Bamenda in {FOUNDED}. Opportunities now cover the whole country, and the Zigex team
                verifies every company before it can post.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
