"use client";

import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "./gsap";
import { currentLanguage } from "@/lib/translate";

declare global {
  interface Window {
    __lpMotion?: boolean;
  }
}

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const POINTER_FINE = "(prefers-reduced-motion: no-preference) and (pointer: fine)";
const DESKTOP_MOTION = "(prefers-reduced-motion: no-preference) and (min-width: 1024px)";
const MOBILE_MOTION = "(prefers-reduced-motion: no-preference) and (max-width: 1023px)";

/**
 * One job-hunt illustration coming alive when its panel arrives: lines draw
 * in, small parts pop, then the art keeps floating and the tag keeps swinging.
 */
function animateArt(panel: HTMLElement, scrollTrigger: ScrollTrigger.Vars) {
  const tl = gsap.timeline({ scrollTrigger: { ...scrollTrigger, once: true } });
  tl.from(panel.querySelectorAll("[data-draw]"), { drawSVG: "0%", duration: 1.2, stagger: 0.15, ease: "power2.inOut" }, 0)
    .from(panel.querySelectorAll("[data-pop]"), { scale: 0, rotate: -90, transformOrigin: "50% 50%", duration: 0.7, stagger: 0.07, ease: "back.out(2.2)" }, 0.2);
  panel.querySelectorAll("[data-float]").forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? 7 : -9, duration: 2.2 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
  });
  panel.querySelectorAll("[data-swing]").forEach((el) => {
    // Swing from the handle (data-swing holds the pivot in SVG units).
    const svgOrigin = el.getAttribute("data-swing") || "0 0";
    gsap.fromTo(el, { rotate: -6, svgOrigin }, { rotate: 8, svgOrigin, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
  });
}

/**
 * Every page-level animation of the landing page (DESIGN.md "Motion"),
 * driven by data-* hooks in the server-rendered sections. Renders nothing.
 * Nothing runs for people who prefer reduced motion: the page is complete
 * and still without it.
 */
export function LandingMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    /* ---------- The job hunt: pinned, panels scroll sideways (desktop) ----------
       Added first: a pin adds scroll space, and every trigger below it must be
       measured after that space exists. */
    mm.add(DESKTOP_MOTION, () => {
      const pin = document.querySelector<HTMLElement>("[data-hunt-pin]");
      const track = document.querySelector<HTMLElement>("[data-hunt-track]");
      if (!pin || !track) return;
      track.dataset.mode = "scroll";
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: pin, pin: true, start: "top top", end: () => `+=${distance()}`, scrub: 1, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>("[data-hunt-panel]", track).forEach((panel) => {
        animateArt(panel, { trigger: panel, containerAnimation: slide, start: "left 75%" });
        gsap.fromTo(
          panel.querySelector("[data-hunt-art]"),
          { rotate: 10, scale: 0.8 },
          { rotate: -4, scale: 1, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left right", end: "right left", scrub: true } },
        );
      });
      return () => {
        delete track.dataset.mode;
      };
    });
    mm.add(MOBILE_MOTION, () => {
      gsap.utils.toArray<HTMLElement>("[data-hunt-panel]").forEach((panel) => {
        animateArt(panel, { trigger: panel, start: "top 70%" });
      });
    });

    mm.add(MOTION_OK, () => {
      window.__lpMotion = true;
      const splits: SplitText[] = [];
      // In French (lib/translate.ts) text is never split into letters or words:
      // the translator can only translate whole sentences, so headings stay intact.
      const translated = currentLanguage() === "fr";

      /* ---------- Hero intro ---------- */
      const title = document.querySelector<HTMLElement>("[data-hero-title]");
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });

      if (title && translated) {
        gsap.fromTo(title, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out" });
      } else if (title) {
        splits.push(
          SplitText.create(title, {
            type: "lines,chars",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(title, { visibility: "visible" });
              return gsap.from(self.chars, { yPercent: 115, rotate: 10, duration: 1.1, stagger: 0.022, ease: "expo.out" });
            },
          }),
        );
      }
      intro
        .fromTo("[data-hero-mark]", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "expo.inOut" }, 0.55)
        .to("[data-hero-slice]", { yPercent: -101, duration: 1.1, stagger: 0.07, ease: "expo.inOut" }, 0.25)
        .from("[data-hero-photo]", { scale: 1.35, duration: 1.8 }, 0.25)
        .fromTo("[data-hero-fade]", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.7)
        .fromTo("[data-sticker]", { autoAlpha: 0, scale: 0, rotate: -220 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.8)" }, 1)
        // Intro done: the flag from the page's inline script has served its purpose.
        .call(() => document.documentElement.removeAttribute("data-lp-motion"));

      /* ---------- Sticker: always turning, faster (and backwards) with scroll ---------- */
      const ring = document.querySelector("[data-sticker-ring]");
      if (ring) {
        const spin = gsap.to(ring, { rotation: 360, duration: 14, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
        ScrollTrigger.create({
          onUpdate(self) {
            const boost = gsap.utils.clamp(-10, 10, self.getVelocity() / 250);
            spin.timeScale(boost || 1);
            gsap.to(spin, { timeScale: 1, duration: 1.2, ease: "power2.out", overwrite: true });
          },
        });
      }

      /* ---------- Hero scroll-out: copy and photo drift apart ---------- */
      const hero = document.querySelector("[data-hero]");
      if (hero) {
        const out = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-copy]", { yPercent: -18, ease: "none", scrollTrigger: out });
        gsap.to("[data-hero-visual]", { yPercent: 12, rotate: 3, ease: "none", scrollTrigger: out });
      }

      /* ---------- Section headlines: letters rise out of their lines ---------- */
      if (!translated) gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        splits.push(
          SplitText.create(el, {
            type: "lines,chars",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.chars, {
                yPercent: 110,
                rotate: 6,
                duration: 1,
                stagger: 0.018,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              });
            },
          }),
        );
      });

      /* ---------- How it works: rows slam in, the phone tilts and swaps screens ---------- */
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((row) => {
        const st = { trigger: row, start: "top 80%", once: true };
        gsap.from(row.querySelector("[data-step-num]"), { xPercent: -80, rotate: -14, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: st });
        gsap.from(row.querySelector("[data-step-body]"), { x: 60, autoAlpha: 0, duration: 1, delay: 0.1, ease: "expo.out", scrollTrigger: st });
      });
      const phone = document.querySelector("[data-phone]");
      if (phone) {
        gsap.fromTo(
          phone,
          { rotate: -9, yPercent: 10 },
          { rotate: 7, yPercent: -6, ease: "none", scrollTrigger: { trigger: "#how-it-works", start: "top bottom", end: "bottom top", scrub: true } },
        );
        const second = document.querySelector("[data-phone-screen='apply']");
        const trigger = document.querySelector("[data-step='2']");
        if (second && trigger) {
          gsap.fromTo(
            second,
            { clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", ease: "none", scrollTrigger: { trigger, start: "top 75%", end: "top 35%", scrub: true } },
          );
        }
      }

      /* ---------- For companies: the dark band opens as a circle from below ---------- */
      gsap.utils.toArray<HTMLElement>("[data-reveal-circle]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "circle(12% at 50% 100%)" },
          { clipPath: "circle(150% at 50% 100%)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 20%", scrub: true } },
        );
        gsap.from(el.querySelectorAll("[data-point]"), {
          x: 80,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 45%", once: true },
        });
      });

      /* ---------- Mission: the statement lights up word by word as you scroll ---------- */
      if (!translated) gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
        splits.push(
          SplitText.create(el, {
            type: "words",
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.words,
                { opacity: 0.12 },
                { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true } },
              );
            },
          }),
        );
      });

      /* ---------- FAQ rows and the closing wordmark ---------- */
      gsap.from("[data-faq] details", {
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-faq]", start: "top 75%", once: true },
      });
      const letters = gsap.utils.toArray<HTMLElement>("[data-wordmark] [data-letter]");
      if (letters.length) {
        gsap.from(letters, {
          yPercent: 100,
          rotate: (i) => (i % 2 ? 12 : -12),
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: "[data-wordmark]", start: "top bottom", end: "bottom bottom", scrub: 1 },
        });
      }

      // Streamed sections (ticker, cards) change the page height after load.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      return () => {
        window.removeEventListener("load", refresh);
        splits.forEach((s) => s.revert());
        window.__lpMotion = false;
      };
    });

    /* ---------- Mouse only: magnetic buttons and jumping wordmark letters ---------- */
    mm.add(POINTER_FINE, () => {
      const cleanups: Array<() => void> = [];

      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * 0.35);
          y((e.clientY - (r.top + r.height / 2)) * 0.45);
        };
        const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-wordmark] [data-letter]").forEach((letter) => {
        const jump = () => gsap.fromTo(letter, { y: 0 }, { y: "-0.12em", duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", overwrite: "auto" });
        letter.addEventListener("pointerenter", jump);
        cleanups.push(() => letter.removeEventListener("pointerenter", jump));
      });

      return () => cleanups.forEach((fn) => fn());
    });
  });

  return null;
}
