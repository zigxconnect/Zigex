import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/public/SiteHeader";
import { OpportunityCard } from "@/components/feed/board/OpportunityCard";
import { fromOutsourced, isClosed, toBoardItem, type BoardItem } from "@/components/feed/board/board-types";
import { landingButton, landingContainer, landingSectionTitle } from "@/components/sections/landing/landing-ui";
import { listPublicFeed } from "@/lib/api/services/feed";
import { listAllOutsourced } from "@/lib/api/services/outsourced";
import { publicPostingPath } from "@/lib/postings";
import { townOf } from "@/lib/places";
import { breadcrumbLd, jsonLdScript, pageMetadata, SITE_URL } from "@/lib/seo";
import { landingFor, LANDINGS, type Landing } from "@/lib/seo-landings";
import { FaqList, TextGrid } from "./FaqList";

export const searchLandingMetadata = (path: string): Metadata => {
  const l = landingFor(path);
  return pageMetadata({ title: l.title, description: l.description, path });
};

type Place = { id: string; name: string; location: string | null };

async function load(l: Landing): Promise<{ open: BoardItem[]; past: BoardItem[]; places: Place[] }> {
  const [rows, shared] = await Promise.all([
    listPublicFeed(l.kind).catch((error) => {
      console.error(`[${l.path}] feed failed:`, error);
      return [];
    }),
    listAllOutsourced().catch(() => []),
  ]);
  const here = (location: string | null) => !l.town || townOf(location)?.name === l.town;
  const own = rows.map((row) => ({ row, item: toBoardItem(l.kind, row) })).filter(({ item }) => here(item.location));
  const items = [...own.map((o) => o.item), ...shared.filter((o) => o.is_local && l.sharedTypes.includes(o.type)).map(fromOutsourced).filter((i) => here(i.location))];

  const places = new Map<string, Place>();
  for (const { row, item } of own) {
    const id = row.company_id ?? row.company_profiles?.id ?? row.company?.id;
    if (id && !places.has(String(id))) places.set(String(id), { id: String(id), name: item.companyName, location: item.location });
  }
  const newest = (a: BoardItem, b: BoardItem) => new Date(b.postedAt ?? 0).getTime() - new Date(a.postedAt ?? 0).getTime();
  return {
    open: items.filter((i) => !isClosed(i)).sort(newest),
    past: items.filter((i) => isClosed(i)).sort(newest).slice(0, 6),
    places: [...places.values()],
  };
}

const itemPath = (i: BoardItem) => (i.kind === "outsourced" ? `/opportunities/${encodeURIComponent(i.slug || i.id)}` : publicPostingPath(i));

function Cards({ items }: { items: BoardItem[] }) {
  return (
    <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={`${item.kind}-${item.id}`} className="min-w-0">
          <OpportunityCard item={item} />
        </li>
      ))}
    </ul>
  );
}

/** One page for a search ("internships in Bamenda"): what's open, who offers it, how to apply, questions. */
export async function SearchLanding({ path }: { path: string }) {
  const l = landingFor(path);
  const { open, past, places } = await load(l);
  const noun = l.kind;
  const where = l.town ?? "Cameroon";

  return (
    <div className="bg-white">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd([{ name: l.h1, path }]))} />
      {open.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: l.h1,
            itemListElement: open.map((i, n) => ({ "@type": "ListItem", position: n + 1, url: `${SITE_URL}${itemPath(i)}`, name: i.title })),
          })}
        />
      )}

      <div className={`${landingContainer} space-y-16 pb-20 pt-12 sm:pt-16`}>
        <header>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-[#0B1B3F] sm:text-5xl">{l.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4A5670]">{l.intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/sign-up" className={landingButton("primary", "lg")}>Create your free account</Link>
            <Link href="/feed" className={landingButton("secondary", "lg")}>Browse all opportunities</Link>
          </div>
        </header>

        <section aria-labelledby="open-title">
          <h2 id="open-title" className={landingSectionTitle}>Open {noun}</h2>
          {open.length > 0 ? (
            <Cards items={open} />
          ) : (
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4A5670]">
              No {noun} in {where} are taking applications today. Create a free account and Zigex will tell you when one opens, or see{" "}
              <Link href="/opportunities" className="font-semibold text-[#155DFC] hover:underline">other opportunities</Link> open now.
            </p>
          )}
        </section>

        {places.length > 0 && (
          <section aria-labelledby="places-title">
            <h2 id="places-title" className={landingSectionTitle}>
              {l.kind === "internships" ? `Companies that take interns in ${where}` : `Who runs ${noun} in ${where}`}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {places.map((p) => (
                <li key={p.id}>
                  <Link href={`/company/${encodeURIComponent(p.id)}`} className="block rounded-2xl p-4 ring-1 ring-[#DCE5F5] hover:bg-[#F3F7FF]">
                    <span className="font-semibold text-[#0B1B3F]">{p.name}</span>
                    {p.location && <span className="mt-0.5 block text-sm text-[#4A5670]">{p.location}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {past.length > 0 && (
          <section aria-labelledby="past-title">
            <h2 id="past-title" className={landingSectionTitle}>Past {noun}</h2>
            <p className="mt-3 text-[15px] text-[#4A5670]">Closed now, but they show what these companies offer.</p>
            <Cards items={past} />
          </section>
        )}

        <section aria-labelledby="guide-title">
          <h2 id="guide-title" className={landingSectionTitle}>Before you apply</h2>
          <TextGrid items={l.guide} />
        </section>

        <FaqList faqs={l.faqs} />

        <nav aria-label="Related pages" className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
          {LANDINGS.filter((o) => o.path !== path).map((o) => (
            <Link key={o.path} href={o.path} className="text-[#155DFC] hover:underline">{o.h1}</Link>
          ))}
          <Link href="/how-to-find-an-internship-in-cameroon" className="text-[#155DFC] hover:underline">How to find an internship</Link>
          <Link href="/about" className="text-[#155DFC] hover:underline">About Zigex</Link>
        </nav>
      </div>
    </div>
  );
}
