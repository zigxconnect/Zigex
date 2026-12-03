/**
 * The end-of-year festive season: string lights on the headers, a seasonal
 * greeting, a line on the landing hero and the student's year on Zigex.
 *
 * It switches itself on and off by date (Cameroon time, UTC+1, no daylight
 * saving), so no release is needed to take it down. NEXT_PUBLIC_FESTIVE
 * overrides the dates: "on" to preview it any day, "off" to hide it.
 */

export type FestiveMoment = "season" | "christmas" | "new-year";

const DOUALA_OFFSET_MS = 60 * 60 * 1000;

/** Month (1-12) and day in Cameroon for a given instant. */
function doualaDate(now: Date) {
  const local = new Date(now.getTime() + DOUALA_OFFSET_MS);
  return { year: local.getUTCFullYear(), month: local.getUTCMonth() + 1, day: local.getUTCDate() };
}

/** Which part of the season it is, or null outside 1 December – 6 January. */
export function festiveMoment(now: Date = new Date()): FestiveMoment | null {
  const flag = process.env.NEXT_PUBLIC_FESTIVE;
  if (flag === "off") return null;

  const { month, day } = doualaDate(now);
  const inSeason = month === 12 || (month === 1 && day <= 6);
  if (!inSeason) return flag === "on" ? "season" : null;

  if (month === 12 && day >= 24 && day <= 26) return "christmas";
  if ((month === 12 && day === 31) || (month === 1 && day <= 2)) return "new-year";
  return "season";
}

/**
 * The year being looked back on: the current year in December, last year in
 * early January (so the recap still makes sense on 3 January).
 */
export function recapYear(now: Date = new Date()): number {
  const { year, month } = doualaDate(now);
  return month === 1 ? year - 1 : year;
}

/** The greeting at the top of the feed. */
export function festiveGreeting(moment: FestiveMoment, firstName?: string): string {
  const name = firstName ? `, ${firstName}` : "";
  switch (moment) {
    case "christmas":
      return `Merry Christmas${name}`;
    case "new-year":
      return `Happy New Year${name}`;
    default:
      return `Season's greetings${name}`;
  }
}
