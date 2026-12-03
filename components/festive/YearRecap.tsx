"use client";

import { useEffect, useId, useState } from "react";
import { Share2, X } from "lucide-react";

export type YearRecapData = {
  year: number;
  applied: number;
  accepted: number;
  internships: number;
  programs: number;
  events: number;
  /** Month of the first application this year, e.g. "March". */
  since: string | null;
};

const BULBS = ["#E5484D", "#FEC84B", "#30A46C", "#5B8CFF"];

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** The year in one line. Says what went well; never puts a zero in big type. */
function headline({ applied, accepted, since }: YearRecapData) {
  if (accepted > 0) return `${accepted} accepted out of ${plural(applied, "application")}.`;
  return `${plural(applied, "application")}${since ? ` since ${since}` : ""}.`;
}

/**
 * "Your 2026 on Zigex": the student's year, shown on the feed during the
 * festive season, with a share to WhatsApp (where students talk). Kept short
 * so the opportunities stay on the first screen of a phone. Built from their
 * own applications, so nothing new is stored. Hidden for good once closed
 * (per browser).
 */
export function YearRecap({ data, siteUrl }: { data: YearRecapData; siteUrl: string }) {
  const titleId = useId();
  const storageKey = `zigex-recap-${data.year}-closed`;
  // Unknown until the browser says whether it was closed, so it never flashes.
  const [open, setOpen] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    try {
      setOpen(localStorage.getItem(storageKey) !== "1");
    } catch {
      setOpen(true);
    }
  }, [storageKey]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(storageKey, "1");
    } catch {
      /* private mode: closes for this visit only */
    }
  };

  const shareText =
    `My ${data.year} on Zigex: ${plural(data.applied, "application")}` +
    (data.accepted ? `, ${plural(data.accepted, "acceptance")}` : "") +
    `. Find internships, programs and events in Cameroon:`;

  const share = async () => {
    const url = `${siteUrl}/?ref=recap-${data.year}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `My ${data.year} on Zigex`, text: shareText, url });
        return;
      } catch (error) {
        if ((error as Error)?.name === "AbortError") return; // they changed their mind
      }
    }
    // Laptops without a share sheet: straight to WhatsApp.
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`, "_blank", "noopener");
    setShared(true);
  };

  // What the applications were, only the kinds they actually applied to.
  const kinds = [
    data.internships && plural(data.internships, "internship"),
    data.programs && plural(data.programs, "program"),
    data.events && plural(data.events, "event"),
  ].filter(Boolean) as string[];

  return (
    <section
      aria-labelledby={titleId}
      className="recap relative mb-6 overflow-hidden rounded-2xl bg-[#0B1B3F] px-4 pb-4 pt-6 text-white sm:px-6 sm:pb-5 sm:pt-7"
    >
      {/* The same lights as the header, strung across the top of the card. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex justify-between px-3">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className={`recap-bulb mt-1.5 block h-[6px] w-[4px] rounded-b-full rounded-t-[2px] sm:h-[7px] sm:w-[5px] ${i >= 14 ? "hidden sm:block" : ""}`}
            style={{
              backgroundColor: BULBS[i % BULBS.length],
              boxShadow: `0 0 8px 1px ${BULBS[i % BULBS.length]}`,
              animationDelay: `${1 + i * 0.12}s`,
            }}
          />
        ))}
      </div>
      {/* A soft blue glow, so the navy isn't flat. */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#155DFC]/30 blur-3xl" />

      <button
        type="button"
        onClick={close}
        aria-label={`Close your ${data.year} on Zigex`}
        className="absolute right-1.5 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#B9C8E6] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-[18px] w-[18px]" />
      </button>

      <div className="relative">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FEC84B] sm:text-xs">
          Your {data.year} on Zigex
        </p>
        <h2 id={titleId} className="mt-1.5 pr-8 font-heading text-xl font-bold leading-snug tracking-tight sm:text-2xl">
          {headline(data)}
        </h2>

        {kinds.length > 1 && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="What you applied to">
            {kinds.map((k) => (
              <li key={k} className="rounded-full bg-white/10 px-3 py-1 text-[13px] font-medium text-[#DCE5F5] ring-1 ring-white/10">
                {k}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="min-w-0 text-sm leading-snug text-[#B9C8E6]">
            {data.accepted > 0 ? "Proud of you." : `Keep going in ${data.year + 1}.`}
          </p>
          <button
            type="button"
            onClick={share}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#0B1B3F] transition-[background-color,transform] hover:bg-[#F3F7FF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEC84B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B3F]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share<span className="hidden sm:inline"> my year</span>
          </button>
        </div>
        <p role="status" className="sr-only">
          {shared ? "WhatsApp opened with your year ready to send." : ""}
        </p>
      </div>

      <style jsx>{`
        @media (prefers-reduced-motion: no-preference) {
          .recap { animation: recap-in 0.5s ease-out both; }
          .recap :global(.recap-bulb) { animation: recap-wave 5s ease-in-out infinite; }
        }
        @keyframes recap-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        /* The same slow travelling glow as the header lights. */
        @keyframes recap-wave {
          0%, 100% { opacity: 1; }
          12% { opacity: 0.35; box-shadow: none; }
          24% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
