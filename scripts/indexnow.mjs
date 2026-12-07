// Tells Bing (which ChatGPT and Copilot search also use) that pages changed, so it
// doesn't wait for its next visit. Run after a production release: npm run indexnow
// The key isn't a secret: it proves the site is ours by being at /<key>.txt.
const SITE = "https://zigexconnect.com";
const KEY = "c0f5adfa30abe61807d7cb3afccec4db";

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
// Pages about Zigex and opportunities; students' profiles are left for crawlers to find.
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !u.includes("/profile/"));
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`${urlList.length} pages sent to IndexNow: ${res.status} ${res.ok ? "accepted" : await res.text()}`);
if (!res.ok) process.exit(1);
