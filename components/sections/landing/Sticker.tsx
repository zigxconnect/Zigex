import { STUDENT_COUNT } from "@/lib/about-zigex";

// Facts already stated in the hero text: free for students, and the
// figure the team publishes. Decoration only.
const RING = `Free for students • ${STUDENT_COUNT} students on Zigex • `;

/**
 * The round accent badge on the hero photo. LandingMotion spins the ring and
 * speeds it up with scroll velocity; without motion it stands still.
 */
export function Sticker({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" data-sticker className={`pointer-events-none select-none ${className}`}>
      <div className="relative h-full w-full rounded-full bg-lp-sun shadow-[0_16px_40px_-16px_rgba(11,27,63,0.45)]">
        <svg data-sticker-ring viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
          <defs>
            <path id="sticker-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
          </defs>
          <text className="fill-lp-ink font-sans text-[17px] font-bold uppercase tracking-[0.14em]">
            <textPath href="#sticker-ring" textLength="462">
              {RING}
            </textPath>
          </text>
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo, no layout shift */}
        <img src="/brand/logo.png" alt="" width={48} height={48} className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 object-contain" />
      </div>
    </div>
  );
}
