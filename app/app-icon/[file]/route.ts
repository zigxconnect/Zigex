import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { festiveMoment } from "@/lib/festive";

/**
 * The app icons (favicon, home screen, installed app), served from one address
 * that doesn't change: the Santa hat set from public/icons/festive in the
 * festive season, the usual public/icons the rest of the year. Browsers and
 * Android compare icon contents, so installed apps pick up the hat and drop it
 * again without a release. Cached for an hour so the switch happens on time.
 */
const FILES = new Set([
  "icon-32.png",
  "icon-48.png",
  "icon-96.png",
  "icon-192.png",
  "icon-512.png",
  "maskable-192.png",
  "maskable-512.png",
  "apple-touch-icon.png",
]);

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!FILES.has(file)) return new Response("Not found", { status: 404 });

  const folder = festiveMoment() ? "public/icons/festive" : "public/icons";
  let body: Buffer;
  try {
    body = await readFile(join(process.cwd(), folder, file));
  } catch {
    // A festive file missing from a build should never cost the app its icon.
    body = await readFile(join(process.cwd(), "public/icons", file));
  }

  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
