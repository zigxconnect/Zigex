# Zigex design: the landing page

The marketing pages speak in **big, confident type on brand blue**, then let
real opportunities do the convincing. The app screens keep the quieter
system in `app/globals.css`; this file covers the signed-out landing page
(`app/(main)/page.tsx`, `components/sections/landing/*`).

**References.** Two sites shaped the direction. Recruited (klutch.studio) won an Awwwards Honorable Mention in 2023: a full-bleed saturated
blue hero with giant condensed capitals, and a rotating sticker badge.
Handshake (joinhandshake.com) uses condensed display type, real employers
right under the hero, and a huge wordmark to close the page. What we
avoided, after looking at the old page and generic fintech pages: three
identical cards per section, every heading the same size and soft blue
washes everywhere.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--lp-blue` | `#155DFC` | Brand. Hero and closing fields, primary buttons, links. White text on it is 5.0:1. |
| `--lp-blue-deep` | `#0F3FB8` | Primary button hover; text on `--lp-sun`. |
| `--lp-ink` | `#0B1B3F` | Headings and body on light; the companies band background. |
| `--lp-slate` | `#4A5670` | Secondary text on white (7.4:1). |
| `--lp-sky` | `#C9D6F2` | Secondary text on ink only (11:1). On blue it's only 3.5:1, so text on blue is always white. |
| `--lp-line` | `#DCE5F5` | Borders and rules. |
| `--lp-mist` | `#F3F7FF` | Quiet section background, chips. |
| `--lp-sun` | `#FFD23F` | The one accent: the sticker badge and the highlight mark in the hero. Never for text on white. |
| urgency | `#C2410C` on `#FFF1E8` | Reserved for "closes soon". |

No gradients on text, no glass, no purple.

## Typography

- **Display: Anton**, uppercase, loaded only on the landing page (`landing-fonts.ts`). Used for the hero headline, section headlines and the closing wordmark. Line height 0.92, tracking 0.
  - `display-xl`: `clamp(3.25rem, 8vw, 6.75rem)` for the hero
  - `display-l`: `clamp(2.5rem, 6vw, 5rem)` for section headlines
  - `display-wordmark`: `clamp(6rem, 30vw, 26rem)` for the closing "ZIGEX"
- **Subheads: Host Grotesk** 600/700 (already site-wide): 1.25rem to 1.5rem.
- **Body: Inter** 400/500: 1rem to 1.125rem, line height 1.6, at most about 65 characters a line.
- **Eyebrow:** Inter 600, 0.8125rem, uppercase, tracking 0.08em.

## Spacing and layout

- 4px base. Section padding `py-20 sm:py-28`; the hero is taller.
- One container: `max-w-6xl px-5 sm:px-8` (`landingContainer`).
- Sections alternate: blue field, white, mist, ink, white, blue. No two neighbours share a background.
- Asymmetric 12-column grids. A headline usually spans 5 columns with content in 7, not centered.

## Shape and depth

- Radius: 12px buttons and chips, 20px cards, 32px the big colour fields' bottom corners.
- One shadow, for floating cards: `0 16px 40px -16px rgba(11,27,63,.35)`.
- Rules (1px `--lp-line`) separate list rows instead of boxing every item.

## Components

- **Buttons** (`landingButton`): primary blue, secondary outline, ghost, and `onBlue`, white with blue text, for colour fields. 44px or 48px tall. Visible focus ring, press scale of 98%.
- **Sticker badge:** a round `--lp-sun` disc with text set along a circle. Decoration only (`aria-hidden`). See Motion.
- **Ticker:** organisations with opportunities on Zigex (companies that have posted, plus those behind open shared listings), from the live feed, set in Anton. See Motion. Hidden when there are fewer than three.
- **Numbered rows:** huge Anton numerals with a heading and text, separated by rules (How it works).
- **FAQ:** native `<details>`, rule-separated.

## Imagery and icons

- Photos: real Zigex students only (`/images/students-hero.webp`), in a 20px-radius frame.
- Product screenshots from `/public/screenshots` where a feature needs showing (the phone in How it works).
- **Illustrations** (`components/sections/landing/illustrations/`): hand-drawn SVG in a sticker style. Ink outlines 4px with round joins, fills from the palette only, and a hard ink shadow offset 8px down-right. Sparkles and confetti for energy. Objects, not people: photos of people are real Zigex students only. On an ink background, put a blue circle behind the art so the ink lines still read.
- Icons: lucide-react, 1.5 stroke, never as decoration in place of words. No emoji.

## Motion

Loud on purpose, GSAP (core, ScrollTrigger, SplitText, DrawSVG, Flip), loaded only by the
landing page. Code: `components/sections/landing/motion/`. Sections carry
`data-*` hooks; `LandingMotion.tsx` animates them.

| Where | What happens | Hook |
| --- | --- | --- |
| Hero intro | Headline letters rise out of their lines, the yellow mark wipes in, five blue slices lift off the photo, text fades up, the sticker spins in | `data-hero-*`, `data-sticker` |
| Hero on scroll | Copy drifts up, photo drifts down and tilts | `data-hero-copy`, `data-hero-visual` |
| Sticker | Always turning; scroll speed spins it faster or backwards | `data-sticker-ring` |
| Ticker | Endless strip that races, reverses and leans with scroll speed; pauses under the mouse | `TickerLoop.tsx` |
| The job hunt | Desktop: pinned, the four panels scroll sideways and each illustration turns and grows as it passes. Phone: panels stack. Both: lines draw in, parts pop, art floats, the tag swings | `data-hunt*`, `data-draw`, `data-pop`, `data-float`, `data-swing` |
| Headlines | Letters rise out of their lines when they reach the screen | `data-split` |
| Opportunity board | Dark stage, newest item featured large. Cards deal in tilted and settle; the filter chips re-lay the grid with Flip (cards glide, leavers shrink away) | `LandingFeed.tsx` |
| How it works | Numerals slam in from the left, text from the right; the phone tilts with scroll and wipes from the list to an opportunity page at step 2 | `data-step*`, `data-phone*` |
| For companies | The dark band opens as a circle from the bottom; points slide in | `data-reveal-circle`, `data-point` |
| Mission | The statement lights up word by word with scroll | `data-scrub-words` |
| Closing | ZIGEX letters rise out of the floor, tilted, with scroll; under a mouse each jumps | `data-wordmark`, `data-letter` |
| Buttons | Main buttons pull towards the mouse | `data-magnetic` |

Rules:

- **Reduced motion:** nothing runs. The page is complete and still.
- **Mouse-only effects** (magnetic, tilt, jumping letters) run only for `pointer: fine`.
- **No flash:** an inline script in `page.tsx` sets `data-lp-motion` on `<html>` before the hero is parsed, so the intro's starting state is hidden by CSS. If GSAP hasn't started within 2.5s, the flag is removed and everything shows. The intro removes it when it ends.
- **No sideways scroll:** the page wrapper is `overflow-x-clip`. Things that start off-screen must never widen the page.
- No dark mode on the landing page: the site's ThemeProvider has `enableSystem={false}` and a light default.
