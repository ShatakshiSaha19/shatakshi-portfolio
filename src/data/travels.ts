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

export const trips: Trip[] = [
  {
    slug: "meghalaya-2025",
    title: "Meghalaya",
    location: "Meghalaya, India",
    date: "July 2025",
    story:
      "A college trip to Meghalaya in the middle of the monsoon. Waterfalls at full force, living root bridges, and clouds low enough to reach out and touch.",
    cover: "/travels/meghalaya-2025/cover.jpg",
    photos: [
      {
        src: "/travels/meghalaya-2025/1.jpg",
        alt: "Shatakshi sitting on rocks by a pool, looking up at a tall waterfall in the mist",
        caption: "Sitting by the falls",
      },
      {
        src: "/travels/meghalaya-2025/2.jpg",
        alt: "Shatakshi standing on a living root bridge surrounded by dense green forest",
        caption: "Walking across a living root bridge",
      },
      {
        src: "/travels/meghalaya-2025/3.jpg",
        alt: "View from stone steps over forested mountains under dark monsoon clouds, with a can in hand",
        caption: "A break on the way down",
      },
      {
        src: "/travels/meghalaya-2025/4.jpg",
        alt: "An outstretched hand against a valley half-hidden under low clouds",
        caption: "Clouds rolling over the valley",
      },
      {
        src: "/travels/meghalaya-2025/5.jpg",
        alt: "A waterfall dropping off a green cliff under a cloudy sky",
        caption: "The falls from the viewpoint",
      },
      {
        src: "/travels/meghalaya-2025/6.jpg",
        alt: "A hand next to a large cluster of pale blue hydrangea flowers",
        caption: "Hydrangeas along the road",
      },
    ],
    sortDate: "2025-07",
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
