#!/usr/bin/env node
/**
 * Resize trip photos for /beyond-code.
 *
 *   npm run photos -- "<folder with your original photos>" <slug>
 *   e.g. npm run photos -- "C:\Users\me\Pictures\Darjeeling" trip-1
 *
 * - Long side capped at 1600px (never upscales), quality-80 progressive JPEG.
 * - Applies the phone's EXIF rotation, then strips ALL metadata (including GPS location).
 * - A file whose name starts with "cover" becomes cover.jpg; otherwise the first photo does.
 * - Remaining photos become 1.jpg, 2.jpg, … in filename order.
 * - Writes to public/travels/<slug>/ and prints a `photos` array to paste into src/data/travels.ts.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [, , srcDir, slug] = process.argv;
if (!srcDir || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run photos -- "<source folder>" <slug>   (slug: lowercase letters, numbers, dashes)');
  process.exit(1);
}

const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"]);
const files = fs
  .readdirSync(srcDir)
  .filter((f) => exts.has(path.extname(f).toLowerCase()))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
if (!files.length) {
  console.error(`No images found in ${srcDir}`);
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public", "travels", slug);
fs.mkdirSync(outDir, { recursive: true });

const coverIdx = Math.max(0, files.findIndex((f) => /^cover/i.test(f)));
const cover = files[coverIdx];
const rest = files.filter((_, i) => i !== coverIdx);

async function convert(file, outName) {
  const out = path.join(outDir, outName);
  const info = await sharp(path.join(srcDir, file))
    .rotate()
    .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(out);
  console.log(`  ${file.padEnd(32)} → ${path.relative(process.cwd(), out)}  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}

console.log(`Resizing ${files.length} photo(s) for "${slug}"`);
await convert(cover, "cover.jpg");
for (let i = 0; i < rest.length; i++) await convert(rest[i], `${i + 1}.jpg`);

console.log("\nPaste into this trip's `photos` in src/data/travels.ts (write real alt text):\n");
console.log("    photos: [");
rest.forEach((_, i) => console.log(`      { src: "/travels/${slug}/${i + 1}.jpg", alt: "[describe photo ${i + 1}]" },`));
console.log("    ],");
