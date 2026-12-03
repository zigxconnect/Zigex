// Festive app icons: the usual Z, a little smaller, wearing a Santa hat on its
// top-right corner. Served instead of the usual icons 1 December – 6 January
// by app/app-icon/[file]/route.ts.
//
//   node scripts/generate-festive-icons.mjs
//
// Needs assets/brand/logo.png and assets/brand/mark-white.png
// (scripts/generate-brand-assets.mjs). Writes public/icons/festive/:
//   icon-{32,48,96,192,512}.png   rounded tile, as the usual icons
//   maskable-{192,512}.png     full-bleed blue, mark and hat inside the 80% safe zone
//   apple-touch-icon.png       180px, opaque
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "assets/brand/logo.png");
const MARK = join(root, "assets/brand/mark-white.png");
const OUT = join(root, "public/icons/festive");
const BLUE = "#155DFC";

await mkdir(OUT, { recursive: true });

/**
 * The hat, drawn on a 120×100 grid: red body curling over to the right, a fur
 * brim and a pompom. Tilted 16° so it sits jauntily on the corner.
 */
const hatSvg = (width) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${Math.round(width * 100 / 120)}" viewBox="0 0 120 100">
  <g transform="rotate(16 60 60)">
    <path d="M14 74 C20 40 42 16 72 16 C90 16 102 28 104 44 C96 38 86 38 80 46 L94 74 Z" fill="#E5484D"/>
    <path d="M80 46 C86 38 96 38 104 44 C102 34 96 26 86 22 C84 30 82 38 80 46 Z" fill="#C2353B"/>
    <path d="M40 34 C48 25 58 21 68 20" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="6" y="68" width="96" height="20" rx="10" fill="#fff"/>
    <rect x="6" y="80" width="96" height="8" rx="4" fill="#DCE5F5"/>
    <circle cx="104" cy="50" r="11" fill="#fff"/>
    <circle cx="107" cy="54" r="5" fill="#DCE5F5"/>
  </g>
</svg>`;

/**
 * The mark at `scale` of the canvas, nudged down a little, with the hat on its
 * top-right corner. Returns composite layers for a `size` square.
 */
async function markWithHat(size, scale) {
  const markSize = Math.round(size * scale);
  const mark = await sharp(MARK).resize(markSize, markSize, { fit: "contain", background: "#0000" }).png().toBuffer();
  const markLeft = Math.round((size - markSize) / 2);
  const markTop = Math.round((size - markSize) / 2 + size * scale * 0.08);

  const hatWidth = Math.round(markSize * 0.62);
  const hat = await sharp(Buffer.from(hatSvg(hatWidth))).png().toBuffer();
  const hatHeight = Math.round(hatWidth * 100 / 120);
  // Brim resting on the right half of the Z's top bar.
  const hatLeft = Math.round(markLeft + markSize - hatWidth * 0.86);
  const hatTop = Math.round(markTop - hatHeight * 0.74);

  return [
    { input: mark, left: markLeft, top: markTop },
    { input: hat, left: hatLeft, top: hatTop },
  ];
}

// 1. Standard icons: the same rounded tile (its corners come from the logo itself).
for (const size of [32, 48, 96, 192, 512]) {
  const tile = await sharp(SRC)
    .resize(size, size)
    // Paint the tile plain blue, keeping its rounded transparent corners.
    .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="100%" height="100%" fill="${BLUE}"/></svg>`), blend: "atop" }])
    .png()
    .toBuffer();
  // Small sizes need a bigger mark to stay readable in a browser tab.
  const scale = size <= 48 ? 0.68 : 0.6;
  await sharp(tile).composite(await markWithHat(size, scale)).png({ compressionLevel: 9 }).toFile(join(OUT, `icon-${size}.png`));
}

const onBlue = async (size, scale) =>
  sharp({ create: { width: size, height: size, channels: 4, background: BLUE } }).composite(await markWithHat(size, scale));

// 2. Maskable: Android may crop to a circle, so everything stays in the middle 80%.
for (const size of [192, 512]) await (await onBlue(size, 0.42)).png({ compressionLevel: 9 }).toFile(join(OUT, `maskable-${size}.png`));

// 3. Apple touch icon: opaque, iOS rounds it.
await (await onBlue(180, 0.54)).flatten({ background: BLUE }).png({ compressionLevel: 9 }).toFile(join(OUT, "apple-touch-icon.png"));

console.log("Festive icons written to public/icons/festive.");
