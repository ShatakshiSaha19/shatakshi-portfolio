import fs from "node:fs";
import path from "node:path";
import type { Trip, TripPhoto } from "@/data/travels";
import { publicFileExists } from "./assets";

export type ResolvedImage = { src: string; exists: boolean; blur?: string; width?: number; height?: number };
export type ResolvedPhoto = TripPhoto & ResolvedImage;
export type ResolvedTrip = Omit<Trip, "photos"> & { coverImage: ResolvedImage; photos: ResolvedPhoto[] };

const cache = new Map<string, ResolvedImage>();

/** Build time: does the file exist, and if so, a tiny base64 blur preview + intrinsic size. */
async function resolveImage(src: string): Promise<ResolvedImage> {
  const hit = cache.get(src);
  if (hit) return hit;
  let out: ResolvedImage = { src, exists: publicFileExists(src) };
  if (out.exists) {
    try {
      const sharp = (await import("sharp")).default;
      const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      const img = sharp(fs.readFileSync(file));
      const meta = await img.metadata();
      const buf = await img.resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
      out = { ...out, blur: `data:image/webp;base64,${buf.toString("base64")}`, width: meta.width, height: meta.height };
    } catch {
      // unreadable image: still render it, just without a blur preview
    }
  }
  cache.set(src, out);
  return out;
}

export async function resolveTrip(trip: Trip, withPhotos = false): Promise<ResolvedTrip> {
  const coverImage = await resolveImage(trip.cover);
  const photos = withPhotos
    ? await Promise.all(trip.photos.map(async (p) => ({ ...p, ...(await resolveImage(p.src)) })))
    : [];
  return { ...trip, coverImage, photos };
}
