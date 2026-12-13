/**
 * ─────────────────────────────────────────────────────────────
 *  BEYOND CODE — trips shown on /beyond-code
 *
 *  Add a trip:
 *   1. Resize your photos:  npm run photos -- "<folder with originals>" <slug>
 *      → writes public/travels/<slug>/cover.jpg, 1.jpg, 2.jpg …
 *   2. Copy a block below, set `slug` to the same folder name, and fill in the text.
 *   3. List every photo in `photos` with real alt text (required: describe what's in it).
 *
 *  Placeholders are [SQUARE_BRACKETS]. Missing photos render as gradient tiles,
 *  so the page works before any images exist.
 * ─────────────────────────────────────────────────────────────
 */

export type TripPhoto = {
  src: string;
  /** Required: describe the photo for screen-reader users. */
  alt: string;
  caption?: string;
};

export type Trip = {
  /** URL + folder name: /beyond-code/<slug>, public/travels/<slug>/ */
  slug: string;
  title: string;
  location: string;
  /** Shown as written, e.g. "January 2025". */
  date: string;
  /** 2–4 lines. */
  story: string;
  cover: string;
  photos: TripPhoto[];
  /** Optional "YYYY-MM" used to order the timeline strip (falls back to array order). */
  sortDate?: string;
};

const photos = (slug: string, n: number): TripPhoto[] =>
  Array.from({ length: n }, (_, i) => ({
    src: `/travels/${slug}/${i + 1}.jpg`,
    alt: `[ALT_TEXT — describe photo ${i + 1}]`,
    caption: `[CAPTION ${i + 1} — optional]`,
  }));

export const trips: Trip[] = [
  {
    slug: "trip-1",
    title: "[TRIP_1_NAME]",
    location: "[PLACE]",
    date: "[MONTH YEAR]",
    story:
      "[STORY — 2 to 4 lines. Who you went with, one moment you still think about, and what the place felt like.]",
    cover: "/travels/trip-1/cover.jpg",
    photos: photos("trip-1", 4),
    sortDate: "[YYYY-MM]",
  },
  {
    slug: "trip-2",
    title: "[TRIP_2_NAME]",
    location: "[PLACE]",
    date: "[MONTH YEAR]",
    story:
      "[STORY — 2 to 4 lines. Who you went with, one moment you still think about, and what the place felt like.]",
    cover: "/travels/trip-2/cover.jpg",
    photos: photos("trip-2", 4),
    sortDate: "[YYYY-MM]",
  },
  {
    slug: "trip-3",
    title: "[TRIP_3_NAME]",
    location: "[PLACE]",
    date: "[MONTH YEAR]",
    story:
      "[STORY — 2 to 4 lines. Who you went with, one moment you still think about, and what the place felt like.]",
    cover: "/travels/trip-3/cover.jpg",
    photos: photos("trip-3", 4),
    sortDate: "[YYYY-MM]",
  },
];

export const getTrip = (slug: string) => trips.find((t) => t.slug === slug);

/** Trips in date order for the timeline strip (unknown dates keep their array order). */
export function tripsByDate(list: Trip[] = trips): Trip[] {
  const valid = (d?: string) => !!d && /^\d{4}-\d{2}$/.test(d);
  return [...list].sort((a, b) =>
    valid(a.sortDate) && valid(b.sortDate) ? a.sortDate!.localeCompare(b.sortDate!) : 0,
  );
}
