import { Suspense } from "react";
import Link from "next/link";
import { latestFeed, type FeedKind } from "@/lib/api/services/feed";
import { fromOutsourced, isClosed, toBoardItem, type BoardItem } from "@/components/feed/board/board-types";
import { listAllOutsourced } from "@/lib/api/services/outsourced";
import { OpportunityCard, OpportunityCardSkeleton } from "@/components/feed/board/OpportunityCard";
import { displayL, eyebrow, landingButton, landingContainer } from "./landing-ui";
import { RevealGrid } from "./motion/RevealGrid";

/**
 * The newest internships, programs and events, straight from the backend feed,
 * so visitors see real opportunities without leaving the landing page (the
 * pattern Handshake and Wellfound use under their heroes).
 *
 * The section is always present (users were losing it when the backend was
 * slow): skeleton cards while loading, the listings, or a short message with a
 * link to the full feed when there is nothing to show or the backend fails.
 */

async function loadLatest(): Promise<{ items: BoardItem[]; failed: boolean }> {
  const kinds: FeedKind[] = ["internships", "programs", "events"];
  const [results, shared] = await Promise.all([
    Promise.allSettled(kinds.map((kind) => latestFeed(kind, 6))),
    listAllOutsourced().catch(() => []),
  ]);
  const newestFirst = (a: BoardItem, b: BoardItem) => new Date(b.postedAt ?? 0).getTime() - new Date(a.postedAt ?? 0).getTime();
  const all = [
    ...results.flatMap((result, i) => (result.status === "fulfilled" ? result.value.map((row) => toBoardItem(kinds[i], row)) : [])),
    ...shared.slice(0, 6).map(fromOutsourced),
  ];
  // A homepage full of "Closed on…" looks abandoned: open ones first, and only
  // recently closed ones (last 60 days) to fill the row when few are open.
  const open = all.filter((item) => !isClosed(item)).sort(newestFirst);
  const recentlyClosed = all
    .filter((item) => isClosed(item) && item.closesAt && Date.now() - new Date(item.closesAt).getTime() < 60 * 86_400_000)
    .sort(newestFirst);
  const items = [...open, ...(open.length < 3 ? recentlyClosed.slice(0, 3 - open.length) : [])].slice(0, 6);
  results.forEach((result, i) => {
    if (result.status === "rejected") console.error(`[landing] latest ${kinds[i]} failed:`, result.reason);
  });
  return { items, failed: results.every((result) => result.status === "rejected") };
}

/**
 * The section: heading and "See all" link render at once; only the grid
 * streams in (skeleton cards meanwhile), so the heading is in the page from
 * the start and its animation never loses it.
 */
export function LatestOpportunitiesSection() {
  return (
    <section id="opportunities" aria-labelledby="latest-title" className="bg-white pb-20 pt-12 sm:pb-28 sm:pt-16 scroll-mt-20">
      <div className={landingContainer}>
        <div className="mb-10 grid gap-6 border-t border-lp-line pt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className={`${eyebrow} text-lp-blue`}>Open now</p>
            <h2 id="latest-title" data-split className={`${displayL} mt-3 text-lp-ink`}>Latest opportunities</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-lp-slate">
              Internships, programs and events you can apply to today.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link href="/feed" className={landingButton("secondary", "md")}>
              See all opportunities
            </Link>
          </div>
        </div>
        <Suspense fallback={<LatestGridSkeleton />}>
          <LatestGrid />
        </Suspense>
      </div>
    </section>
  );
}

/** Suspense fallback: same size as the loaded grid, so nothing jumps when it arrives. */
function LatestGridSkeleton() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading opportunities">
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i}>
          <OpportunityCardSkeleton />
        </li>
      ))}
    </ul>
  );
}

async function LatestGrid() {
  const { items, failed } = await loadLatest();

  if (items.length === 0) {
    return (
      <div className="rounded-[20px] bg-lp-mist px-6 py-10 ring-1 ring-lp-line">
        <p className="font-heading text-lg font-semibold text-lp-ink">
          {failed ? "We couldn't load the latest opportunities." : "New opportunities are on the way."}
        </p>
        <p className="mt-2 text-[15px] text-lp-slate">
          {failed
            ? "Open the full list to see everything that's available."
            : "Create your account and we'll notify you as soon as companies post."}
        </p>
      </div>
    );
  }

  return (
    <RevealGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={`${item.kind}-${item.id}`} className="min-w-0">
          <OpportunityCard item={item} />
        </li>
      ))}
    </RevealGrid>
  );
}
