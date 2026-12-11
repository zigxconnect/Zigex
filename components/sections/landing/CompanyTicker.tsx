import { latestFeed, type FeedKind } from "@/lib/api/services/feed";
import { fromOutsourced, isClosed, toBoardItem } from "@/components/feed/board/board-types";
import { listAllOutsourced } from "@/lib/api/services/outsourced";
import { landingContainer, eyebrow } from "./landing-ui";
import { TickerLoop } from "./motion/TickerLoop";

const KINDS: FeedKind[] = ["internships", "programs", "events"];
// The feed's fallback name for postings without a company; not a real name.
const PLACEHOLDER = "Zigex partner";

/**
 * Organisations with opportunities on Zigex: companies that have posted
 * recently, plus the organisations behind open shared listings (same cached
 * data as the rest of the page).
 */
async function postingCompanies(): Promise<string[]> {
  const [results, shared] = await Promise.all([
    Promise.allSettled(KINDS.map((kind) => latestFeed(kind, 6))),
    listAllOutsourced().catch(() => []),
  ]);
  const posted = results.flatMap((r, i) => (r.status === "fulfilled" ? r.value.map((row) => toBoardItem(KINDS[i], row)) : []));
  const sharedOpen = shared.map(fromOutsourced).filter((item) => !isClosed(item));
  const names = [...posted, ...sharedOpen]
    .map((item) => item.companyName?.trim())
    .filter((name): name is string => Boolean(name) && name !== PLACEHOLDER);
  return [...new Set(names)];
}

/**
 * Real proof under the hero: who has opportunities on Zigex, as a strip that
 * reacts to scrolling (the pattern Handshake uses with employer logos).
 * Renders nothing when there are fewer than three names, so it never looks
 * thin or invented.
 */
export async function CompanyTicker() {
  const names = await postingCompanies().catch(() => []);
  if (names.length < 3) return null;

  return (
    <section aria-labelledby="ticker-title" className="bg-white pb-4 pt-14 sm:pt-16">
      <div className={`${landingContainer} mb-4`}>
        <h2 id="ticker-title" className={`${eyebrow} text-lp-slate`}>
          Opportunities on Zigex from
        </h2>
      </div>
      {/* Screen readers get the list once; the moving strip is decoration. */}
      <ul className="sr-only">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <TickerLoop names={names} />
    </section>
  );
}
