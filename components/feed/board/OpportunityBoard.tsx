"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import * as SelectPrimitive from "@radix-ui/react-select";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { landingButton } from "@/components/sections/landing/landing-ui";
import { POSTER_GRID, isClosed, type BoardItem } from "./board-types";
import { PosterCard } from "./PosterCard";

gsap.registerPlugin(Flip);

type Tab = "all" | "internships" | "programs" | "events" | "outsourced";
type Sort = "newest" | "closing";
type Tone = "ink" | "light";

const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "internships", label: "Internships" },
  { id: "programs", label: "Programs" },
  { id: "events", label: "Events" },
  { id: "outsourced", label: "Worldwide" },
];

const SORTS: { id: Sort; label: string }[] = [
  { id: "newest", label: "Newest first" },
  { id: "closing", label: "Closing soon" },
];

const PAGE_SIZE = 12;

/**
 * The controls come in two tones: on the ink stage (signed out, the page's
 * header) and on white (signed in, under the greeting). Same shapes, 44px+
 * targets, one focus ring per tone.
 */
const TONE = {
  ink: {
    chip: "bg-white/10 text-white hover:bg-white/20",
    chipActive: "bg-lp-sun text-lp-ink",
    count: "text-lp-sky",
    countActive: "text-lp-ink/70",
    pill: "bg-white/10 text-white hover:bg-white/20 data-[state=open]:bg-white/20",
    ring: "focus-visible:ring-2 focus-visible:ring-lp-sun focus-visible:ring-offset-2 focus-visible:ring-offset-lp-ink",
    switchOn: "data-[state=checked]:bg-lp-sun",
    switchOff: "bg-white/25",
  },
  light: {
    chip: "bg-white text-lp-slate ring-1 ring-lp-line hover:bg-lp-mist hover:text-lp-ink",
    chipActive: "bg-lp-ink text-white",
    count: "text-[#7B869C]",
    countActive: "text-white/70",
    pill: "bg-white text-lp-ink ring-1 ring-lp-line hover:bg-lp-mist data-[state=open]:ring-lp-blue",
    ring: "focus-visible:ring-2 focus-visible:ring-lp-blue focus-visible:ring-offset-2",
    switchOn: "data-[state=checked]:bg-lp-blue",
    switchOff: "bg-[#CBD5E6]",
  },
} as const;

const matches = (item: BoardItem, query: string) => {
  if (!query) return true;
  const haystack = [item.title, item.companyName, item.location, ...item.skills].join(" ").toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
};

/**
 * The /feed board. Signed out, `intro` (the page title) sits on an ink stage
 * with the search and filters; signed in, the filters sit on white under the
 * greeting and the top bar does the searching on wider screens.
 *
 * Every change of filter, search or sort re-lays the grid with GSAP Flip:
 * staying cards glide to their new places, new ones pop in, leavers shrink
 * away. Nothing moves with reduced motion.
 */
export function OpportunityBoard({
  items,
  searchInHeader = false,
  intro,
}: {
  items: BoardItem[];
  searchInHeader?: boolean;
  intro?: ReactNode;
}) {
  const pathname = usePathname();
  const params = useSearchParams();
  const tone: Tone = intro ? "ink" : "light";
  const t = TONE[tone];

  // View state lives in the URL, so a filtered list can be shared or bookmarked.
  const tab = (TABS.some((x) => x.id === params.get("type")) ? params.get("type") : "all") as Tab;
  const sort: Sort = params.get("sort") === "closing" ? "closing" : "newest";
  const freeOnly = params.get("free") === "1";
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  // A search from the top bar changes ?q= while this page stays mounted.
  useEffect(() => setQuery(urlQuery), [urlQuery]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [showClosed, setShowClosed] = useState(false);
  const uid = useId();

  // Flip: remember where the cards are just before a change, animate after React re-renders.
  const listRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const capture = () => {
    if (!listRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    flipState.current = Flip.getState(listRef.current.querySelectorAll("[data-flip-id]"), { props: "opacity" });
  };

  // Filtering happens here, on the items already loaded, so the URL is updated
  // with the browser's history API: Next.js keeps useSearchParams in sync but
  // doesn't re-render the page on the server. router.replace() refetched every
  // opportunity, the applications and the profile on each tap.
  const setParam = (key: string, value: string | null) => {
    capture();
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    window.history.replaceState(null, "", `${pathname}${next.size ? `?${next}` : ""}`);
    setVisible(PAGE_SIZE);
  };

  // Closed opportunities can't be applied to, so they sit in a separate,
  // collapsed list below the open ones (still useful to see what gets posted).
  const open = useMemo(() => items.filter((item) => !isClosed(item)), [items]);
  const closed = useMemo(
    () =>
      items
        .filter((item) => isClosed(item) && matches(item, query.trim()) && (tab === "all" || item.kind === tab))
        .sort((a, b) => new Date(b.closesAt ?? b.startsAt ?? 0).getTime() - new Date(a.closesAt ?? a.startsAt ?? 0).getTime()),
    [items, query, tab],
  );
  const searched = useMemo(() => open.filter((item) => matches(item, query.trim()) && (!freeOnly || !item.hasFee)), [open, query, freeOnly]);
  const counts = useMemo(
    () => ({
      all: searched.length,
      internships: searched.filter((i) => i.kind === "internships").length,
      programs: searched.filter((i) => i.kind === "programs").length,
      events: searched.filter((i) => i.kind === "events").length,
      outsourced: searched.filter((i) => i.kind === "outsourced").length,
    }),
    [searched],
  );
  const results = useMemo(() => {
    const list = tab === "all" ? searched : searched.filter((i) => i.kind === tab);
    const time = (d: string | null, fallback: number) => (d ? new Date(d).getTime() : fallback);
    return [...list].sort((a, b) =>
      sort === "closing"
        ? time(a.closesAt ?? a.startsAt, Infinity) - time(b.closesAt ?? b.startsAt, Infinity)
        : time(b.postedAt, 0) - time(a.postedAt, 0),
    );
  }, [searched, tab, sort]);
  const shown = results.slice(0, visible);

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !listRef.current) return;
    flipState.current = null;
    const flip = Flip.from(state, {
      targets: listRef.current.querySelectorAll("[data-flip-id]"),
      duration: 0.6,
      ease: "expo.inOut",
      scale: true,
      absoluteOnLeave: true,
      stagger: 0.025,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.55, ease: "back.out(1.5)", stagger: 0.04 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: "power2.in" }),
    });
    return () => {
      flip.progress(1);
    };
  }, [shown.map((i) => `${i.kind}-${i.id}`).join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

  const clearAll = () => {
    capture();
    setQuery("");
    window.history.replaceState(null, "", pathname);
    setVisible(PAGE_SIZE);
  };

  // Tabs with nothing in them are noise ("Events 0"); the chosen one always stays.
  const tabs = TABS.filter((x) => x.id === "all" || x.id === tab || counts[x.id] > 0);

  const search = (
    <form
      className={searchInHeader ? "md:hidden" : ""}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        setParam("q", query.trim() || null);
      }}
    >
      <label htmlFor="feed-search" className="sr-only">
        Search opportunities
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-lp-slate" aria-hidden="true" />
        <input
          id="feed-search"
          type="search"
          value={query}
          onChange={(e) => {
            capture();
            setQuery(e.target.value);
            setVisible(PAGE_SIZE);
          }}
          placeholder="Title, company, skill or town"
          className={`h-14 w-full rounded-full bg-white pl-14 pr-14 text-base text-lp-ink placeholder:text-[#7B869C] focus:outline-none [&::-webkit-search-cancel-button]:hidden ${
            tone === "ink" ? "focus:ring-4 focus:ring-lp-sun" : "ring-1 ring-lp-line focus:ring-4 focus:ring-lp-blue/20"
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setParam("q", null);
            }}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-lp-slate hover:bg-lp-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lp-blue"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </form>
  );

  const filters = (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="-mx-4 min-w-0 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 xl:flex-1 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Type of opportunity" className="flex w-max gap-2">
          {tabs.map((x) => {
            const active = tab === x.id;
            return (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setParam("type", x.id === "all" ? null : x.id)}
                className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none ${t.ring} ${active ? t.chipActive : t.chip}`}
              >
                {x.label}
                <span className={`text-[13px] tabular-nums ${active ? t.countActive : t.count}`}>{counts[x.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <span id={`${uid}-sort`} className="sr-only">
          Sort by
        </span>
        <SelectPrimitive.Root value={sort} onValueChange={(v) => setParam("sort", v === "closing" ? "closing" : null)}>
          <SelectPrimitive.Trigger
            aria-labelledby={`${uid}-sort`}
            className={`inline-flex h-11 flex-1 items-center justify-between gap-2 whitespace-nowrap rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none sm:flex-none ${t.pill} ${t.ring}`}
          >
            <SelectPrimitive.Value />
            <SelectPrimitive.Icon>
              <ChevronDown className="h-4 w-4 opacity-70" aria-hidden="true" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              position="popper"
              sideOffset={6}
              className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl border border-lp-line bg-white p-1 shadow-[0_16px_40px_-12px_rgba(11,27,63,0.25)]"
            >
              <SelectPrimitive.Viewport>
                {SORTS.map((option) => (
                  <SelectPrimitive.Item
                    key={option.id}
                    value={option.id}
                    className="relative flex h-10 cursor-pointer select-none items-center rounded-xl pl-3 pr-9 text-base text-lp-ink outline-none data-[highlighted]:bg-lp-mist data-[state=checked]:font-semibold"
                  >
                    <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                    <SelectPrimitive.ItemIndicator className="absolute right-3">
                      <Check className="h-4 w-4 text-lp-blue" aria-hidden="true" />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>

        <label
          htmlFor={`${uid}-free`}
          className={`inline-flex h-11 flex-1 cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-full px-5 text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-2 sm:flex-none ${t.pill} ${
            tone === "ink" ? "has-[:focus-visible]:ring-lp-sun" : "has-[:focus-visible]:ring-lp-blue"
          }`}
        >
          Free only
          <SwitchPrimitive.Root
            id={`${uid}-free`}
            checked={freeOnly}
            onCheckedChange={(on) => setParam("free", on ? "1" : null)}
            className={`relative h-6 w-10 shrink-0 rounded-full transition-colors focus-visible:outline-none ${t.switchOff} ${t.switchOn}`}
          >
            <SwitchPrimitive.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[18px]" />
          </SwitchPrimitive.Root>
        </label>
      </div>
    </div>
  );

  return (
    <div>
      {tone === "ink" ? (
        // Signed out: the page's header is a stage holding the title, the search and the filters.
        <div className="relative overflow-hidden rounded-[28px] bg-lp-ink px-5 py-8 text-white sm:px-10 sm:py-12">
          <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lp-blue/40 blur-3xl" />
          <div className="relative">
            {intro}
            <div className="mt-8 max-w-3xl">{search}</div>
            <div className="mt-6">{filters}</div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {search}
          {filters}
        </div>
      )}

      {/* Results */}
      <p className="mt-8 text-sm font-semibold text-lp-slate" aria-live="polite">
        {results.length} open {results.length === 1 ? "opportunity" : "opportunities"}
        {query.trim() && <> for &ldquo;{query.trim()}&rdquo;</>}
      </p>

      {results.length === 0 ? (
        <div className="mt-4 rounded-[24px] bg-lp-mist px-6 py-10 text-center ring-1 ring-lp-line">
          <p className="font-heading text-lg font-semibold text-lp-ink">
            {open.length === 0 ? "Nothing is open right now." : "No opportunities match these filters."}
          </p>
          <p className="mt-1 text-base text-lp-slate">
            {open.length === 0
              ? "Companies post new internships, programs and events regularly. See what was posted recently below."
              : "Try another word, or clear the filters to see everything that's open."}
          </p>
          {open.length > 0 && (
            <button type="button" onClick={clearAll} className={`${landingButton("secondary", "md")} mt-5`}>
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <ul ref={listRef} className={`mt-4 ${POSTER_GRID}`}>
          {shown.map((item) => (
            <li key={`${item.kind}-${item.id}`} data-flip-id={`${item.kind}-${item.id}`} className="min-w-0">
              <PosterCard item={item} />
            </li>
          ))}
        </ul>
      )}

      {visible < results.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {
              capture();
              setVisible((v) => v + PAGE_SIZE);
            }}
            className={landingButton("secondary", "md")}
          >
            Load more opportunities
          </button>
        </div>
      )}

      {closed.length > 0 && (
        <section aria-labelledby="closed-title" className="mt-12">
          <button
            type="button"
            id="closed-title"
            onClick={() => setShowClosed((v) => !v)}
            aria-expanded={showClosed || open.length === 0}
            className="flex h-11 items-center gap-2 rounded-full px-1 font-heading text-base font-semibold text-lp-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lp-blue"
          >
            Recently closed
            <span className="text-sm font-normal text-[#7B869C]">{closed.length}</span>
            <ChevronDown
              className={`h-4 w-4 text-lp-slate transition-transform ${showClosed || open.length === 0 ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
          {/* Expanded by default when nothing is open, so the page is never empty. */}
          {(showClosed || open.length === 0) && (
            <ul className={`mt-3 ${POSTER_GRID}`}>
              {closed.map((item) => (
                <li key={`closed-${item.kind}-${item.id}`} className="min-w-0">
                  <PosterCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
