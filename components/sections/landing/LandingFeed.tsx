"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import type { BoardItem } from "@/components/feed/board/board-types";
import { KIND, PosterCard } from "@/components/feed/board/PosterCard";
import { gsap, ScrollTrigger } from "./motion/gsap";

gsap.registerPlugin(Flip);

/** What a student would filter by: the opportunity's own type ("Fellowship"), else its kind. */
const groupOf = (item: BoardItem) => item.typeLabel ?? KIND[item.kind].plural;
type Filter = string;

/**
 * The landing page's opportunity board. Dark stage, the newest item featured
 * large, filter chips by type. Cards are the shared PosterCard (also on /feed).
 * With motion: cards deal in on scroll, and filtering re-lays the grid with
 * GSAP Flip (cards glide to their new places, leavers shrink away). Without
 * motion or JavaScript it is a plain, complete grid.
 */
export function LandingFeed({ items }: { items: BoardItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [shown, setShown] = useState(items.length);
  // Groups by how many items they hold, largest first.
  const counts = new Map<string, number>();
  items.forEach((item) => counts.set(groupOf(item), (counts.get(groupOf(item)) ?? 0) + 1));
  const groups = [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)!);

  // Entrance: cards deal in as the grid reaches the screen.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        gsap.set(cards, { autoAlpha: 0, y: 100, rotate: (i) => (i % 2 ? 5 : -5) });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.1, stagger: 0.09, ease: "expo.out", overwrite: true }),
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: root },
  );

  const { contextSafe } = useGSAP({ scope: root });

  // Show the chosen kind; the first visible card becomes the featured one.
  const choose = contextSafe((next: Filter) => {
    if (next === filter) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = reduce ? null : Flip.getState(cards, { props: "opacity" });

    let first = true;
    let visible = 0;
    cards.forEach((card) => {
      const match = next === "all" || card.dataset.group === next;
      card.style.display = match ? "" : "none";
      card.dataset.featured = String(match && first);
      if (match) {
        first = false;
        visible++;
      }
    });
    setFilter(next);
    setShown(visible);

    if (state) {
      Flip.from(state, {
        duration: 0.7,
        ease: "expo.inOut",
        // Only leavers come out of the layout, so the grid keeps its height while it changes.
        absoluteOnLeave: true,
        scale: true,
        stagger: 0.03,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.6, rotate: -6 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.6)" }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.6, rotate: 6, duration: 0.4, ease: "power2.in" }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
  });

  return (
    <div ref={root}>
      {groups.length > 1 && (
        <div className="-mx-5 mb-8 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <div role="group" aria-label="Show opportunities by type" className="flex w-max gap-2">
            {["all", ...groups].map((k) => {
              const active = filter === k;
              const label = k === "all" ? "All" : k;
              const count = k === "all" ? items.length : counts.get(k);
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(k)}
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lp-sun focus-visible:ring-offset-2 focus-visible:ring-offset-lp-ink ${
                    active ? "bg-lp-sun text-lp-ink" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {label}
                  <span className={`text-[13px] ${active ? "text-lp-ink/70" : "text-lp-sky"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <p aria-live="polite" className="sr-only">
        {shown} {shown === 1 ? "opportunity" : "opportunities"} shown
      </p>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(0,auto)] lg:grid-cols-3 lg:gap-5">
        {items.map((item, i) => (
          <li
            key={`${item.kind}-${item.id}`}
            data-card
            data-group={groupOf(item)}
            data-featured={String(i === 0)}
            data-flip-id={`${item.kind}-${item.id}`}
            className="group/card min-w-0 sm:data-[featured=true]:col-span-2 lg:data-[featured=true]:row-span-2"
          >
            <PosterCard item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

