/**
 * Opportunities board — app/(public)/feed/page.tsx
 *
 * One job: help a student find an internship, program or event and open it.
 * Search, type tabs, sort and a "Free only" filter over every open item
 * (the old page showed at most 9 in a carousel). Removed from the old page:
 * the marketing banner (the landing page does that), blog carousel, stats with
 * fallback numbers, fake "featured/popular" badges and profile percentage,
 * the details slide-over (rows open the shareable detail page) and the pop-up.
 *
 * Signed-in students also get their application status and profile strength.
 */

import { Suspense } from "react";
import type { Metadata } from "next";
import { publicPostingPath } from "@/lib/postings";
import { OpportunityBoard } from "@/components/feed/board/OpportunityBoard";
import { PosterCardSkeleton } from "@/components/feed/board/PosterCard";
import { BoardRail } from "@/components/feed/board/BoardRail";
import { StudentRail, type ApplicationsSummary, type ProfileStrength } from "@/components/feed/board/StudentRail";
import { listApplications } from "@/lib/api/services/applications";
import { getMyProfile } from "@/lib/api/services/profile";
import { applicationKind, targetId, toApplicationStatus } from "@/lib/api/applications-shape";
import { POSTER_GRID, fromOutsourced, toBoardItem, type BoardItem } from "@/components/feed/board/board-types";
import { listAllOutsourced } from "@/lib/api/services/outsourced";
import { listPublicFeed, type FeedKind } from "@/lib/api/services/feed";
import { pageMetadata } from "@/lib/seo";
import { PicksSkeleton } from "@/components/digest/PicksView";
import { RecommendedPicks } from "@/components/digest/RecommendedPicks";
import { getOptionalAuth } from "@/lib/utils/auth-context";
import { festiveGreeting, festiveMoment, recapYear } from "@/lib/festive";
import { SITE_URL } from "@/lib/seo";
import { YearRecap, type YearRecapData } from "@/components/festive/YearRecap";
import { anton } from "@/components/sections/landing/landing-fonts";
import { displayL, eyebrow } from "@/components/sections/landing/landing-ui";
import type { ApplicationRow } from "@/lib/api/applications-shape";

export const metadata: Metadata = pageMetadata({
  title: "Internships, programs and events in Cameroon",
  description: "Search open internships, training programs and events from verified companies in Bamenda and across Cameroon.",
  path: "/feed",
});

const KINDS: FeedKind[] = ["internships", "programs", "events"];

async function loadBoardItems(): Promise<{ items: BoardItem[]; failed: boolean }> {
  const [results, shared] = await Promise.all([
    Promise.allSettled(KINDS.map((kind) => listPublicFeed(kind))),
    // Opportunities Zigex shares from other organisers sit on the same board.
    listAllOutsourced().catch((error) => {
      console.error("[feed] outsourced failed:", error);
      return [];
    }),
  ]);
  const items = [
    ...results.flatMap((result, i) => (result.status === "fulfilled" ? result.value.map((row) => toBoardItem(KINDS[i], row)) : [])),
    ...shared.map(fromOutsourced),
  ];
  results.forEach((result, i) => {
    if (result.status === "rejected") console.error(`[feed] ${KINDS[i]} failed:`, result.reason);
  });
  return { items, failed: results.every((r) => r.status === "rejected") };
}

/** Signed out, the page title sits on the board's ink stage, above the search. */
function Intro() {
  return (
    <div className="max-w-3xl">
      <p className={`${eyebrow} text-lp-sun`}>Open now</p>
      <h1 className={`${displayL} mt-3 text-white`}>Opportunities</h1>
      <p className="mt-4 text-lg leading-relaxed text-lp-sky">
        Internships, programs and events from companies in Bamenda and across Cameroon, plus fellowships and summits worldwide.
      </p>
    </div>
  );
}

async function Board({ signedIn }: { signedIn: boolean }) {
  const { items, failed } = await loadBoardItems();
  if (failed) {
    return (
      <div className="space-y-6">
        {!signedIn && (
          <div className="rounded-[28px] bg-lp-ink px-5 py-8 sm:px-10 sm:py-12">
            <Intro />
          </div>
        )}
      <div className="rounded-[24px] bg-lp-mist px-6 py-12 text-center ring-1 ring-lp-line">
        <p className="font-heading text-lg font-semibold text-[#0B1B3F]">Opportunities couldn&apos;t load.</p>
        <p className="mt-1 text-[15px] text-[#4A5670]">The server is slow to respond. Refresh the page in a moment.</p>
      </div>
      </div>
    );
  }
  // Signed in, the top bar search drives the board on wider screens.
  return <OpportunityBoard items={items} searchInHeader={signedIn} intro={signedIn ? undefined : <Intro />} />;
}

/** Same footprint as the loaded board, so the page doesn't jump. */
function BoardSkeleton({ signedIn }: { signedIn: boolean }) {
  return (
    <div aria-busy="true" aria-label="Loading opportunities">
      {signedIn ? (
        <div className="space-y-3">
          <div className="h-14 rounded-full bg-lp-mist md:hidden" />
          <div className="flex gap-2">
            {[64, 110, 96].map((w) => (
              <div key={w} className="h-11 rounded-full bg-lp-mist" style={{ width: w }} />
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-[28px] bg-lp-ink px-5 py-8 sm:px-10 sm:py-12">
          <Intro />
          <div className="mt-8 h-14 max-w-3xl rounded-full bg-white/90" />
          <div className="mt-6 flex gap-2">
            {[64, 110, 96].map((w) => (
              <div key={w} className="h-11 rounded-full bg-white/10" style={{ width: w }} />
            ))}
          </div>
        </div>
      )}
      <div className="mt-8 h-4 w-40 rounded bg-lp-mist" />
      <div className={`mt-4 ${POSTER_GRID}`}>
        {Array.from({ length: 6 }, (_, i) => (
          <PosterCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The student's year on Zigex, from the applications already loaded. Null with none this year. */
function toYearRecap(rows: ApplicationRow[], year: number): YearRecapData | null {
  const thisYear = rows.filter((r) => {
    if (!r.created_at || toApplicationStatus(r.status) === "not_applied") return false;
    // Cameroon time (UTC+1), so a 31 December 23:30 application counts for that year.
    return new Date(new Date(r.created_at).getTime() + 3_600_000).getUTCFullYear() === year;
  });
  if (thisYear.length === 0) return null;
  const kinds = thisYear.map(applicationKind);
  const first = thisYear.reduce((a, b) => (new Date(a.created_at!) < new Date(b.created_at!) ? a : b));
  const firstMonth = new Date(new Date(first.created_at!).getTime() + 3_600_000).getUTCMonth();
  return {
    year,
    applied: thisYear.length,
    accepted: thisYear.filter((r) => toApplicationStatus(r.status) === "accepted").length,
    internships: kinds.filter((k) => k === "internship").length,
    programs: kinds.filter((k) => k === "program").length,
    events: kinds.filter((k) => k === "event").length,
    // "Since December" says nothing when it is December.
    since: firstMonth < 11 ? MONTHS[firstMonth] : null,
  };
}

async function loadApplications(): Promise<{ summary: ApplicationsSummary; recap: YearRecapData | null } | null> {
  try {
    const rows = await listApplications({ withPostings: true });
    const moment = festiveMoment();
    const statuses = rows.map((r) => toApplicationStatus(r.status)).filter((s) => s !== "not_applied");
    const latestRow = rows.find((r) => toApplicationStatus(r.status) !== "not_applied");
    const kind = latestRow ? applicationKind(latestRow) : null;
    const id = latestRow ? targetId(latestRow) : null;
    const summary: ApplicationsSummary = {
      total: statuses.length,
      inReview: statuses.filter((s) => s === "pending").length,
      accepted: statuses.filter((s) => s === "accepted").length,
      notSelected: statuses.filter((s) => s === "rejected").length,
      latest:
        latestRow && kind
          ? {
              title: latestRow[kind]?.title ?? "Your application",
              status: toApplicationStatus(latestRow.status) as "pending" | "accepted" | "rejected",
              href: id ? publicPostingPath({ id, slug: latestRow[kind]?.slug }) : null,
            }
          : null,
    };
    return { summary, recap: moment ? toYearRecap(rows, recapYear()) : null };
  } catch (error) {
    console.error("[feed] applications failed:", error);
    return null;
  }
}

const filled = (v: unknown) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

/** What companies look at first, in the order worth doing. */
async function loadProfileStrength(): Promise<ProfileStrength | null> {
  try {
    const row = await getMyProfile();
    const p = (row?.profile ?? row) as Record<string, unknown> | null;
    if (!p) return null;
    const steps = [
      { label: "Profile photo", done: filled(p.avatar_url) || filled(p.profile_picture) },
      { label: "School and course", done: filled(p.university) && filled(p.field_of_study) },
      { label: "About you", done: filled(p.about) },
      { label: "Skills", done: filled(p.hard_skills) },
      { label: "Location", done: filled(p.location) },
      { label: "Portfolio or LinkedIn link", done: filled(p.portfolio_url) || filled(p.github_url) || filled(p.linkedin_url) },
    ];
    return { steps, percent: Math.round((steps.filter((s) => s.done).length / steps.length) * 100) };
  } catch (error) {
    console.error("[feed] profile failed:", error);
    return null;
  }
}

/** One plain sentence about the student's own situation, under the greeting. */
function statusLine(apps: ApplicationsSummary | null): string {
  if (!apps) return "Find an internship, program or event and apply with your profile.";
  if (apps.accepted > 0 && apps.latest?.status === "accepted") return `You were accepted to ${apps.latest.title}.`;
  if (apps.inReview > 0) return `${apps.inReview} application${apps.inReview === 1 ? " is" : "s are"} waiting for a reply.`;
  if (apps.total === 0) return "Find an internship, program or event and apply with your profile.";
  return "Here's what's open right now.";
}

export default async function FeedPage() {
  const { user, isAuthenticated } = await getOptionalAuth();
  const [workspaces, loaded, profile] = isAuthenticated
    ? await Promise.all([
        import("@/lib/actions/intenship.actions").then((m) => m.getUserWorkspaces()).catch(() => []),
        loadApplications(),
        loadProfileStrength(),
      ])
    : [[], null, null];
  const applications = loaded?.summary ?? null;
  const recap = loaded?.recap ?? null;
  // 1 December – 6 January: the greeting changes for Christmas and New Year.
  const moment = festiveMoment();
  const firstName = user?.name ? user.name.split(" ")[0] : undefined;

  return (
    // No side padding of its own on phones: the shell already gives 16px.
    <div className={`${anton.variable} mx-auto w-full max-w-[1600px] pb-16 sm:px-6 lg:px-8`}>
      {isAuthenticated ? (
        <header className="mb-6">
          <h1 className="font-heading text-[28px] font-bold leading-tight tracking-tight text-[#0B1B3F]">
            {moment ? festiveGreeting(moment, firstName) : `Welcome back${firstName ? `, ${firstName}` : ""}`}
          </h1>
          <p className="mt-1 text-base text-[#4A5670]">{statusLine(applications)}</p>
        </header>
      ) : null}


      <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_260px]">
        <section aria-label="Opportunities" className="min-w-0">
          {recap && <YearRecap data={recap} siteUrl={SITE_URL} />}
          {isAuthenticated && (
            <Suspense fallback={<PicksSkeleton />}>
              <RecommendedPicks />
            </Suspense>
          )}
          <Suspense fallback={<BoardSkeleton signedIn={isAuthenticated} />}>
            <Board signedIn={isAuthenticated} />
          </Suspense>
        </section>
        <aside className="min-w-0">
          <div className="lg:sticky lg:top-24">
            {isAuthenticated ? (
              <StudentRail applications={applications} profile={profile} workspaces={workspaces} />
            ) : (
              <BoardRail signedIn={false} workspaces={[]} />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
