/**
 * Is this a plausible human name? Shared by the sign-up form, the /api/v1
 * passthrough (which refuses bot sign-ups) and the student directory (which
 * hides accounts the bots already made).
 *
 * Allows letters from any alphabet with their accents, and the spaces,
 * hyphens, apostrophes and dots real names use ("Ngwa-Lum", "N'dri", "St. Clair").
 * Refuses digits, emoji, symbols and links: the spam accounts were named
 * like "🎰100k TL bonusla kasayi bosaltmayi…".
 */
const NAME = /^\p{L}[\p{L}\p{M}' .\-’]*$/u;

export const NAME_MAX = 50;

export function isPlausibleName(raw: string | null | undefined, max = NAME_MAX): boolean {
  const name = (raw ?? "").trim();
  if (name.length < 2 || name.length > max) return false;
  if (!NAME.test(name)) return false;
  // "aaaaaa", "....": no real name repeats one character five times in a row.
  if (/(.)\1{4,}/u.test(name)) return false;
  // "site.com", "www.x": a dot joined to a word is a web address ("J.R." and "St. Clair" are fine).
  if (/\p{L}\.\p{L}{2,}/u.test(name)) return false;
  return true;
}

/** A first + last name as the backend stores it (full_name). */
export const isPlausibleFullName = (raw: string | null | undefined) => isPlausibleName(raw, NAME_MAX * 2 + 1);
