"use client";

import { useEffect, useRef, useState } from "react";
import { festiveMoment, type FestiveMoment } from "@/lib/festive";

/**
 * The season, read in the browser after hydration so server and client never
 * disagree about the date; the decorations fade in a moment after load.
 */
export function useFestive(): FestiveMoment | null {
  const [moment, setMoment] = useState<FestiveMoment | null>(null);
  useEffect(() => setMoment(festiveMoment()), []);
  return moment;
}

// Christmas red, Zigex gold, green and Zigex blue, in that order along the wire.
const BULB_COLORS = ["#E5484D", "#FEC84B", "#30A46C", "#3B7BFF"];
const SPACING = 30; // px between bulbs; matches the wire's drape below
const BULBS = 76; // enough for a 2280px-wide screen; the rest is clipped

// One drape of wire per bulb, drawn once and repeated.
const WIRE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${SPACING}' height='12'%3E%3Cpath d='M0 1 Q${SPACING / 2} 11 ${SPACING} 1' fill='none' stroke='%230B1B3F' stroke-opacity='.4' stroke-width='1.1'/%3E%3C/svg%3E")`;

/**
 * A string of lights hanging from the bottom edge of a header, like the fairy
 * lights strung across homes and shops in December. On load they switch on
 * one by one, left to right, then a slow glow travels along the wire.
 * Pure CSS: no canvas, no images. Under "reduce motion" they are simply lit.
 * Smaller on phones, where content starts closer to the header.
 * Decorative only: hidden from screen readers and never in the way of a tap.
 */
export function FestiveLights() {
  const moment = useFestive();
  if (!moment) return null;

  return (
    <div
      aria-hidden="true"
      className="festive-lights pointer-events-none absolute inset-x-0 top-full h-4 overflow-hidden [background-size:30px_8px] sm:h-6 sm:[background-size:30px_12px]"
      style={{ backgroundImage: WIRE, backgroundRepeat: "repeat-x", backgroundPosition: `${SPACING / 2}px -1px` }}
    >
      <div className="flex">
        {Array.from({ length: BULBS }, (_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <span key={i} className="flex shrink-0 flex-col items-center" style={{ width: SPACING }}>
              {/* Socket */}
              <span className="mt-[5px] block h-[2px] w-[3px] rounded-[1px] bg-[#0B1B3F]/60 sm:mt-[9px] sm:h-[3px] sm:w-[4px]" />
              {/* Glass, with a small highlight so it reads as a bulb, not a dot */}
              <span
                className="festive-bulb block h-[7px] w-[5px] rounded-b-full rounded-t-[2px] sm:h-[10px] sm:w-[7px] sm:rounded-t-[3px]"
                style={
                  {
                    backgroundColor: color,
                    backgroundImage: "radial-gradient(circle at 35% 30%, rgba(255,255,255,.75) 0 1.2px, transparent 2px)",
                    "--glow": color,
                    // Switch on left to right, then a wave every 5s that travels the same way.
                    "--on": `${Math.min(i, 50) * 28}ms`,
                    "--wave": `${1.6 + i * 0.12}s`,
                  } as React.CSSProperties
                }
              />
            </span>
          );
        })}
      </div>

      <style jsx>{`
        .festive-lights :global(.festive-bulb) {
          box-shadow: 0 0 7px 1px color-mix(in srgb, var(--glow) 55%, transparent);
        }
        @media (prefers-reduced-motion: no-preference) {
          .festive-lights :global(.festive-bulb) {
            animation:
              festive-on 0.35s ease-out var(--on) both,
              festive-wave 5s ease-in-out var(--wave) infinite;
          }
        }
        @keyframes festive-on {
          from { opacity: 0.12; box-shadow: none; }
          to { opacity: 1; }
        }
        @keyframes festive-wave {
          0%, 100% { opacity: 1; }
          12% { opacity: 0.4; box-shadow: none; }
          24% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/** Today in Cameroon, e.g. "2026-12-25": the key for a once-a-moment surprise. */
const seasonKey = (moment: FestiveMoment) => {
  const d = new Date(Date.now() + 3_600_000);
  // One "season" burst per December; Christmas and New Year get their own.
  const year = d.getUTCMonth() === 0 ? d.getUTCFullYear() - 1 : d.getUTCFullYear();
  return `zigex-festive-burst-${moment}-${year}`;
};

const STARS = 9;

/**
 * A small Santa hat tipped on the corner of the Z logo; it wiggles when you
 * point at the logo. Once at the start of the season, once on Christmas and
 * once at New Year, a few gold stars burst from the logo, like a doodle.
 * Outside the season it renders the logo alone.
 */
export function FestiveLogo({ children }: { children: React.ReactNode }) {
  const moment = useFestive();
  const ref = useRef<HTMLSpanElement>(null);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    if (!moment || !ref.current) return;
    // Only the logo actually on screen (the top bar and sidebar both have one).
    if (ref.current.offsetParent === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const key = seasonKey(moment);
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      return; // no storage, no surprise: it would repeat on every page
    }
    // Marked as seen only when it actually plays, so a cancelled timer
    // (navigating away, React re-running effects) doesn't use it up.
    const start = setTimeout(() => {
      try {
        if (localStorage.getItem(key)) return; // the other logo got there first
        localStorage.setItem(key, "1");
      } catch {
        return;
      }
      setBurst(true);
    }, 700);
    const end = setTimeout(() => setBurst(false), 2600);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, [moment]);

  return (
    <span ref={ref} className="festive-logo group/logo relative inline-flex shrink-0">
      {children}
      {moment && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 20"
          className="festive-hat pointer-events-none absolute -right-2 -top-2.5 h-[18px] w-[20px] origin-[30%_90%] rotate-[18deg] motion-safe:animate-[festive-hat-in_0.5s_ease-out_both] motion-safe:group-hover/logo:animate-[festive-hat-wiggle_0.6s_ease-in-out]"
        >
          {/* Hat body, curling over to the right */}
          <path d="M3 15 C5 7 10 2 16 3 C19 3.5 21 6 21 9 C19 7.5 17 7.5 16 9 L19 15 Z" fill="#E5484D" />
          <path d="M16 9 C17 7.5 19 7.5 21 9 C20.6 6.6 19.4 4.6 17.4 3.6 C17 5.4 16.5 7.2 16 9 Z" fill="#C2353B" />
          <path d="M8.5 6.5 C10.5 4.4 12.8 3.4 15 3.3" stroke="#fff" strokeOpacity=".4" strokeWidth="1" fill="none" strokeLinecap="round" />
          {/* Fur brim */}
          <rect x="1.5" y="14" width="19" height="4.5" rx="2.25" fill="#fff" stroke="#DCE5F5" strokeWidth=".6" />
          {/* Pompom */}
          <circle cx="21" cy="9.5" r="2.4" fill="#fff" stroke="#DCE5F5" strokeWidth=".6" />
        </svg>
      )}

      {burst && (
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10">
          {Array.from({ length: STARS }, (_, i) => {
            const angle = (i / STARS) * Math.PI * 2 - Math.PI / 2;
            const distance = 26 + (i % 3) * 8;
            return (
              <svg
                key={i}
                viewBox="0 0 20 20"
                className="festive-star absolute -ml-1.5 -mt-1.5 h-3 w-3"
                style={
                  {
                    "--dx": `${Math.cos(angle) * distance}px`,
                    "--dy": `${Math.sin(angle) * distance}px`,
                    animationDelay: `${(i % 3) * 60}ms`,
                  } as React.CSSProperties
                }
              >
                <path d="M10 1.8l2.4 5 5.4.6-4 3.7 1.1 5.4L10 13.8l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z" fill="#FEC84B" stroke="#D9A21B" strokeWidth=".8" strokeLinejoin="round" />
              </svg>
            );
          })}
        </span>
      )}
    </span>
  );
}
