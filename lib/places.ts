/** Cameroonian towns opportunities are posted in, with their region and the areas companies write instead of the town. */
const TOWNS: { name: string; region: string; match: RegExp }[] = [
  { name: "Bamenda", region: "North West", match: /\b(bamenda|nkwen|mawa|bambili|mankon)\b/i },
  { name: "Buea", region: "South West", match: /\b(buea|molyko)\b/i },
  { name: "Limbe", region: "South West", match: /\blimbe\b/i },
  { name: "Kumba", region: "South West", match: /\bkumba\b/i },
  { name: "Douala", region: "Littoral", match: /\b(douala|akwa|bonanjo)\b/i },
  { name: "Yaoundé", region: "Centre", match: /\byaound(e|é)/i },
  { name: "Bafoussam", region: "West", match: /\bbafoussam\b/i },
  { name: "Dschang", region: "West", match: /\bdschang\b/i },
];

/** The town in a free-text location ("Mawa, Mile 6 Nkwen" → Bamenda), or null. */
export function townOf(location: string | null | undefined): { name: string; region: string } | null {
  return (location && TOWNS.find((t) => t.match.test(location))) || null;
}
