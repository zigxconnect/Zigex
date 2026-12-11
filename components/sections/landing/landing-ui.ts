/**
 * Shared landing-page styles (tokens and roles in DESIGN.md), so buttons,
 * containers and headings are the same everywhere on the page.
 *
 * Button standard:
 * - Heights: 44px (md, the minimum comfortable touch target) and 48px (lg).
 * - 12px radius, 15–16px semibold label, 8px gap to an icon.
 * - States: hover darkens, press scales to 98%, keyboard focus shows a ring.
 */

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap " +
  "transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out " +
  "active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lp-blue " +
  "focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const sizes = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-base",
};

const variants = {
  // Solid brand blue: the one main action in a view.
  primary: "bg-lp-blue text-white shadow-sm shadow-lp-blue/25 hover:bg-lp-blue-deep",
  // Quiet outline for the alternative action next to a primary.
  secondary: "bg-white text-lp-ink border border-lp-line hover:border-lp-blue/40 hover:bg-lp-mist",
  // Text-only, for low-emphasis actions such as "Sign in" in the header.
  ghost: "text-lp-ink hover:bg-lp-mist",
  // The main action on a blue or ink field: white with blue text.
  onBlue: "bg-white text-lp-blue hover:bg-lp-mist focus-visible:ring-white focus-visible:ring-offset-lp-blue",
  // The alternative action on a blue or ink field.
  outlineOnBlue: "text-white ring-1 ring-inset ring-white/50 hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-lp-blue",
};

export function landingButton(variant: keyof typeof variants = "primary", size: keyof typeof sizes = "md") {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}

/** One container width and side padding for every section. */
export const landingContainer = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/** Display headlines: Anton, uppercase, tight (DESIGN.md typography). */
export const displayXl = "font-display uppercase leading-[0.92] text-[clamp(3.25rem,8vw,6.75rem)]";
export const displayL = "font-display uppercase leading-[0.92] text-[clamp(2.5rem,6vw,5rem)]";

/** Small uppercase label above a headline. */
export const eyebrow = "text-[13px] font-semibold uppercase tracking-[0.08em]";

/**
 * Plain section heading, used by the about, companies and guide pages. Those
 * pages don't load the display font, so this stays Host Grotesk.
 */
export const landingSectionTitle = "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-lp-ink";
export const landingSectionLead = "mt-4 max-w-2xl text-lg leading-relaxed text-lp-slate";
