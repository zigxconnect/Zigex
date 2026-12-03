"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useFestive } from "./Festive";

const COPY = {
  season: "Home for the holidays? Line up your January internship.",
  christmas: "Merry Christmas from Zigex. New internships open for January.",
  "new-year": "Happy New Year! Start it with real work experience.",
} as const;

/**
 * One line above the hero headline in December: the break is when students
 * plan the next semester, so the greeting points at what opens in January.
 */
export function FestiveHeroNote() {
  const moment = useFestive();
  if (!moment) return null;

  return (
    <Link
      href="/feed?sort=newest"
      className="festive-note group mb-6 inline-flex max-w-full items-center gap-2.5 rounded-2xl border sm:rounded-full border-[#F4D58D] bg-[#FFF8E6] py-1.5 pl-1.5 pr-4 text-sm font-medium text-[#5C3B00] transition-colors hover:border-[#E8B949] hover:bg-[#FFF2D1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155DFC] focus-visible:ring-offset-2"
    >
      <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#F4D58D]">
        {/* A small gold star, the one festive symbol everyone shares */}
        <svg viewBox="0 0 20 20" className="h-4 w-4">
          <path
            d="M10 1.8l2.4 5 5.4.6-4 3.7 1.1 5.4L10 13.8l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"
            fill="#FEC84B"
            stroke="#D9A21B"
            strokeWidth=".8"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="leading-snug">{COPY[moment]}</span>
      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />

      <style jsx>{`
        @media (prefers-reduced-motion: no-preference) {
          .festive-note { animation: festive-note-in 0.5s ease-out both; }
        }
        @keyframes festive-note-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Link>
  );
}
