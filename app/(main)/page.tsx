import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/public/SiteHeader";
import HeroSection from "@/components/sections/landing/HeroSection";
import { HeroOpportunity } from "@/components/sections/landing/HeroOpportunity";
import { CompanyTicker } from "@/components/sections/landing/CompanyTicker";
import { LatestOpportunitiesSection } from "@/components/sections/landing/LatestOpportunities";
import { JobHuntSection } from "@/components/sections/landing/JobHuntSection";
import { HowItWorksSection } from "@/components/sections/landing/HowItWorksSection";
import { ForCompaniesSection } from "@/components/sections/landing/ForCompaniesSection";
import { VisionMissionSection } from "@/components/sections/landing/VisionMissionSection";
import { FaqSection } from "@/components/sections/landing/FaqSection";
import CommunitySection from "@/components/sections/landing/CommunitySection";
import { AccountDeletedNotice } from "@/components/sections/landing/AccountDeletedNotice";
import { LandingMotion } from "@/components/sections/landing/motion/LandingMotion";
import { anton } from "@/components/sections/landing/landing-fonts";

/**
 * Runs before the hero is parsed. When motion is allowed it flags <html> so
 * the CSS hides what the GSAP intro reveals (no flash of the final state).
 * If GSAP hasn't started within 2.5s (slow phone, blocked script), the flag
 * goes and everything shows as it is.
 */
const MOTION_FLAG = `(function(){try{if(!matchMedia("(prefers-reduced-motion: no-preference)").matches)return;var d=document.documentElement;d.setAttribute("data-lp-motion","");setTimeout(function(){if(!window.__lpMotion)d.removeAttribute("data-lp-motion")},2500)}catch(e){}})();`;

/**
 * Landing page, for signed-out visitors (signed-in students are sent to /feed
 * by proxy.ts). Design direction and tokens: DESIGN.md; motion:
 * components/sections/landing/motion. Kept short on purpose: say what it is,
 * show real opportunities, explain the steps, serve companies, answer
 * questions, ask.
 */
export default function LandingPage() {
  // overflow-x-clip: animations start elements off to the side; never let
  // them widen the page. clip, not hidden, so the sticky header still works.
  return (
    <div className={`${anton.variable} flex flex-col overflow-x-clip bg-white`}>
      <script dangerouslySetInnerHTML={{ __html: MOTION_FLAG }} />
      <SiteHeader />
      <HeroSection
        card={
          <Suspense fallback={null}>
            <HeroOpportunity />
          </Suspense>
        }
      />

      {/* Live data streams in separately so a slow backend never delays the
          hero; the ticker hides itself when there's nothing to show. */}
      <Suspense fallback={null}>
        <CompanyTicker />
      </Suspense>
      <LatestOpportunitiesSection />

      <JobHuntSection />
      <HowItWorksSection />
      <ForCompaniesSection />
      <VisionMissionSection />
      <FaqSection />
      <CommunitySection />
      <AccountDeletedNotice />
      <LandingMotion />
    </div>
  );
}
