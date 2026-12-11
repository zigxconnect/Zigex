"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "./gsap";
import styles from "../landing.module.css";

/**
 * The company names as an endless strip. It drifts on its own, races (and
 * flips direction) with scroll speed, leans into fast scrolls, and pauses
 * under the mouse. Without motion it is a still row.
 */
export function TickerLoop({ names }: { names: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  // Repeat short lists so one copy is wider than the screen, then double it for the loop.
  const row = Array.from({ length: Math.ceil(10 / names.length) }, () => names).flat();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector("[data-track]")!;
        const loop = gsap.to(track, { xPercent: -50, duration: row.length * 3.5, ease: "none", repeat: -1 });
        const skew = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3.out" });
        let direction = 1;

        const st = ScrollTrigger.create({
          onUpdate(self) {
            const v = self.getVelocity();
            if (Math.abs(v) > 40) direction = v > 0 ? 1 : -1;
            loop.timeScale(direction * (1 + Math.min(Math.abs(v) / 180, 9)));
            gsap.to(loop, { timeScale: direction, duration: 1.4, ease: "power2.out", overwrite: true });
            skew(gsap.utils.clamp(-14, 14, v / -120));
            gsap.delayedCall(0.15, () => skew(0));
          },
        });

        const el = root.current!;
        const pause = () => gsap.to(loop, { timeScale: 0, duration: 0.5, overwrite: true });
        const resume = () => gsap.to(loop, { timeScale: direction, duration: 0.8, overwrite: true });
        el.addEventListener("pointerenter", pause);
        el.addEventListener("pointerleave", resume);
        // The strip just streamed in and pushed the page down.
        ScrollTrigger.refresh();

        return () => {
          st.kill();
          el.removeEventListener("pointerenter", pause);
          el.removeEventListener("pointerleave", resume);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className={`${styles.ticker} overflow-hidden py-2`}>
      <div data-track className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {row.map((name, i) => (
              <span key={`${copy}-${i}`} className="flex items-center whitespace-nowrap font-display text-4xl uppercase text-lp-ink sm:text-6xl">
                <span className="px-6 sm:px-10">{name}</span>
                <span className="inline-block h-3 w-3 rotate-45 bg-lp-blue sm:h-4 sm:w-4" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
