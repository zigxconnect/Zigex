"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CalendarDays, Globe2, GraduationCap } from "lucide-react";
import { isClosed, type BoardItem, type BoardKind } from "./board-types";
import { daysUntil, deadlineDay } from "@/lib/utils/deadline";
import { postingPath } from "@/lib/postings";
import { CoverImage } from "@/components/CoverImage";
import { SafeImg } from "@/components/SafeImg";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";

/** Each kind gets one colour from the palette (DESIGN.md), used for its badge. */
export const KIND: Record<BoardKind, { label: string; plural: string; noun: string; icon: typeof Briefcase; badge: string }> = {
  internships: { label: "Internship", plural: "Internships", noun: "internship", icon: Briefcase, badge: "bg-lp-blue text-white" },
  programs: { label: "Program", plural: "Programs", noun: "program", icon: GraduationCap, badge: "bg-lp-sun text-lp-ink" },
  events: { label: "Event", plural: "Events", noun: "event", icon: CalendarDays, badge: "bg-white text-lp-ink" },
  outsourced: { label: "Worldwide", plural: "Worldwide", noun: "opportunity", icon: Globe2, badge: "bg-lp-ink text-white ring-1 ring-white/30" },
};

const fmt = (d: string, o: Intl.DateTimeFormatOptions) => new Date(d).toLocaleDateString("en-GB", o);

/** "15 Dec – 22 Dec 2026", one date for events and one-day things. */
function when(item: BoardItem) {
  const { startsAt: s, endsAt: e } = item;
  if (!s) return null;
  if (item.kind === "events" || !e || deadlineDay(s) === deadlineDay(e)) return fmt(s, { day: "numeric", month: "short", year: "numeric" });
  const sameYear = new Date(s).getFullYear() === new Date(e).getFullYear();
  return `${fmt(s, sameYear ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" })} – ${fmt(e, { day: "numeric", month: "short", year: "numeric" })}`;
}

/** The deadline as a countdown: what a student scanning the board needs first. */
function deadline(item: BoardItem): { text: string; urgent: boolean; closed?: boolean } | null {
  if (isClosed(item)) return { text: item.closesAt ? `Closed ${fmt(item.closesAt, { day: "numeric", month: "short" })}` : "Ended", urgent: false, closed: true };
  const days = daysUntil(item.closesAt);
  if (days === null) return null;
  if (days <= 0) return { text: "Last day", urgent: true };
  if (days === 1) return { text: "1 day left", urgent: true };
  if (days <= 14) return { text: `${days} days left`, urgent: days <= 7 };
  return { text: `Closes ${fmt(item.closesAt!, { day: "numeric", month: "short" })}`, urgent: false };
}

function cost(item: BoardItem) {
  if (item.kind === "outsourced") return item.fundingLabel ?? null;
  if (!item.hasFee) return "Free";
  return item.priceXaf ? `${item.priceXaf.toLocaleString("en-US")} XAF` : "Fee applies";
}

/**
 * One opportunity as a poster: the flyer up front with its type and the
 * countdown on it, then who, what, when, where and cost, and an arrow that
 * turns on hover. Used by the landing board and /feed. A parent marked
 * `group/card` with data-featured="true" gets the large layout (landing).
 */
export function PosterCard({ item, headingLevel = 3 }: { item: BoardItem; headingLevel?: 2 | 3 }) {
  const kind = KIND[item.kind];
  const due = deadline(item);
  const dates = when(item);
  const where = item.workMode === "remote" ? "Remote" : item.location?.split(",")[0]?.trim();
  const price = cost(item);
  const closed = isClosed(item);
  const [failed, setFailed] = useState(false);
  const Heading = `h${headingLevel}` as const;
  const sizes = "(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw";

  return (
    <Link
      href={postingPath(item.kind, item)}
      className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white text-lp-ink ring-1 ring-lp-line transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(11,27,63,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-sun"
    >
      {/* The flyer, whole, on a blurred copy of itself (flyers carry their own dates and prices). */}
      <div className="relative aspect-[4/3] overflow-hidden bg-lp-mist group-data-[featured=true]/card:lg:aspect-auto group-data-[featured=true]/card:lg:min-h-[360px] group-data-[featured=true]/card:lg:flex-1">
        {item.image && !failed ? (
          <>
            <CoverImage src={item.image} sizes={sizes} className="scale-110 object-cover opacity-60 blur-xl" />
            <CoverImage
              src={item.image}
              sizes={sizes}
              onFail={() => setFailed(true)}
              className={`object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] ${closed ? "saturate-[0.5]" : ""}`}
            />
          </>
        ) : (
          <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-lp-blue">
            <kind.icon className="h-14 w-14 text-white/60" />
          </div>
        )}
        {/* One row that wraps, so longer labels (French) stack instead of overlapping. */}
        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
          <span className={`rounded-full px-3 py-1 text-[13px] font-bold uppercase tracking-[0.06em] shadow-sm ${kind.badge}`}>
            {item.typeLabel ?? kind.label}
          </span>
          {due && (
            <span
              className={`ml-auto rounded-full px-3 py-1 text-[13px] font-bold shadow-sm ${
                due.urgent ? "bg-[#C2410C] text-white" : due.closed ? "bg-lp-ink/80 text-white" : "bg-white text-lp-ink"
              }`}
            >
              {due.text}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 group-data-[featured=true]/card:lg:flex-none group-data-[featured=true]/card:lg:p-7">
        <div className="flex items-center gap-2 text-sm text-lp-slate">
          {/* The initial sits behind the logo, so a logo that fails to load leaves the initial. */}
          <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md bg-lp-blue text-xs font-bold text-white">
            {item.companyName.charAt(0)}
            {item.companyLogo && <SafeImg src={item.companyLogo} alt="" className="absolute inset-0 h-full w-full bg-white object-cover" />}
          </span>
          <span className="min-w-0 truncate font-medium">{item.companyName}</span>
          {item.companyVerified && <VerifiedBadge className="text-base" />}
        </div>
        <Heading className="mt-2 line-clamp-2 [overflow-wrap:anywhere] font-heading text-lg font-bold leading-snug group-data-[featured=true]/card:lg:text-[1.75rem] group-data-[featured=true]/card:lg:leading-tight">
          {item.title}
        </Heading>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="min-w-0 text-sm leading-relaxed text-lp-slate">
            {[dates, where].filter(Boolean).join(" · ")}
            {price && (
              <>
                {(dates || where) && <br />}
                <span className={`font-semibold ${price === "Free" || item.kind === "outsourced" ? "text-[#067647]" : "text-lp-ink"}`}>{price}</span>
              </>
            )}
          </p>
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lp-ink text-white transition-[transform,background-color] duration-300 group-hover:rotate-45 group-hover:bg-lp-blue"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <span className="sr-only">View {kind.noun}</span>
      </div>
    </Link>
  );
}

/** Loading placeholder with the poster's footprint. */
export function PosterCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-lp-line">
      <div className="aspect-[4/3] bg-lp-mist motion-safe:animate-pulse" />
      <div className="space-y-2 p-5">
        <div className="h-3 w-1/3 rounded bg-lp-mist" />
        <div className="h-4 w-4/5 rounded bg-lp-mist motion-safe:animate-pulse" />
        <div className="h-3 w-1/2 rounded bg-lp-mist" />
      </div>
    </div>
  );
}
