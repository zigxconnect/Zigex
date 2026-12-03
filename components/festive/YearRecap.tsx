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

/** One sentence that reads the year back, in the student's favour. */
function headline({ applied, accepted }: YearRecapData) {
  if (accepted > 0) return `You got in. ${plural(accepted, "acceptance")} this year.`;
  if (applied >= 5) return `You went for it: ${plural(applied, "application")}.`;
  return `You made a start: ${plural(applied, "application")}.`;
}

/**
 * "Your 2026 on Zigex": the student's year in four numbers, shown on the feed
 * during the festive season, with a share to WhatsApp (where students talk).
 * Built from their own applications, so nothing new is stored. Hidden for good
 * once closed (per browser).
 */
export function YearRecap({ data, siteUrl }: { data: YearRecapData; siteUrl: string }) {
  const titleId = useId();
  const storageKey = `zigex-recap-${data.year}-closed`;
  // Unknown until the browser says whether it was closed, so it never flashes.
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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
    setCopied(true);
  };

  const stats = [
    { label: "Applications", value: data.applied },
    { label: "Accepted", value: data.accepted },
    { label: "Internships", value: data.internships },
    { label: "Programs & events", value: data.programs + data.events },
  ];

  return (
    <section
      aria-labelledby={titleId}
      className="recap relative mb-6 overflow-hidden rounded-2xl bg-[#0B1B3F] px-5 pb-5 pt-7 text-white sm:px-7 sm:pb-6"
    >
      {/* The same lights as the header, strung across the top of the card. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex justify-between px-3">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="recap-bulb mt-1.5 block h-[7px] w-[5px] rounded-b-full rounded-t-[2px]"
            style={{
              backgroundColor: BULBS[i % BULBS.length],
              boxShadow: `0 0 8px 1px ${BULBS[i % BULBS.length]}`,
              animationDelay: `${(i * 0.41) % 2.4}s`,
            }}
          />
        ))}
      </div>
      {/* A soft blue glow, so the navy isn't flat. */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#155DFC]/30 blur-3xl" />

      <button
        type="button"
        onClick={close}
        aria-label={`Close your ${data.year} on Zigex`}
        className="absolute right-2 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#B9C8E6] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FEC84B]">
          Your {data.year} on Zigex{data.since ? ` · since ${data.since}` : ""}
        </p>
        <h2 id={titleId} className="mt-2 max-w-xl pr-8 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-[28px]">
          {headline(data)}
        </h2>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l-2 border-white/15 pl-3">
              <dt className="text-[13px] text-[#B9C8E6]">{s.label}</dt>
              <dd className="font-heading text-3xl font-bold leading-tight tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-[#DCE5F5]">
            {data.accepted > 0 ? "Proud of you. Bring a friend along in " : "Keep going. More doors open in "}
            {data.year + 1}.
          </p>
          <button
            type="button"
            onClick={share}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[15px] font-semibold text-[#0B1B3F] transition-[background-color,transform] hover:bg-[#F3F7FF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEC84B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B3F]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share my year
          </button>
        </div>
        <p role="status" className="sr-only">
          {copied ? "WhatsApp opened with your year ready to send." : ""}
        </p>
      </div>

      <style jsx>{`
        @media (prefers-reduced-motion: no-preference) {
          .recap { animation: recap-in 0.5s ease-out both; }
          .recap :global(.recap-bulb) { animation: recap-twinkle 2.4s ease-in-out infinite; }
        }
        @keyframes recap-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes recap-twinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; box-shadow: none; }
        }
      `}</style>
    </section>
  );
}
