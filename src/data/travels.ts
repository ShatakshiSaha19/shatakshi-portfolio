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
  /** Named places, shown on the trip card. */
  places?: string[];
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
      "A college trip to Meghalaya in the middle of the monsoon. We started in Shillong, stopped at Elephant Falls, went on to Cherrapunji and climbed down to the Double Decker Root Bridge, walked around Mawlynnong, and ended at Phe Phe Falls. Clouds low enough to touch the whole way, and my legs still remember all those steps.",
    places: ["Shillong", "Elephant Falls", "Cherrapunji", "Double Decker Root Bridge", "Mawlynnong", "Phe Phe Falls"],
    cover: "/travels/meghalaya-2025/cover.jpg",
    photos: [
      {
        src: "/travels/meghalaya-2025/1.jpg",
        alt: "Shatakshi sitting on rocks by a pool, looking up at Phe Phe Falls in the mist",
        caption: "Phe Phe Falls. Worth every step down.",
      },
      {
        src: "/travels/meghalaya-2025/2.jpg",
        alt: "Shatakshi standing on the Double Decker Root Bridge surrounded by dense green forest",
        caption: "The Double Decker Root Bridge, grown from living roots, not built",
      },
      {
        src: "/travels/meghalaya-2025/3.jpg",
        alt: "View from stone steps over forested mountains under dark monsoon clouds, with a can in hand",
        caption: "A Red Bull break on the steps. Going down is easy; coming back up is not.",
      },
      {
        src: "/travels/meghalaya-2025/4.jpg",
        alt: "An outstretched hand against a valley half-hidden under low clouds",
        caption: "Close enough to touch the clouds",
      },
      {
        src: "/travels/meghalaya-2025/5.jpg",
        alt: "Phe Phe Falls dropping off a green cliff under a cloudy sky",
        caption: "Phe Phe Falls from the viewpoint",
      },
      {
        src: "/travels/meghalaya-2025/6.jpg",
        alt: "A hand next to a large cluster of pale blue hydrangea flowers",
        caption: "Hydrangeas everywhere along the road",
      },
    ],
    sortDate: "2025-07",
  },
  {
    slug: "sikkim-2026",
    title: "Sikkim",
    location: "Sikkim, India",
    date: "April 2026",
    story:
      "Our second college trip. We started in Gangtok with a visit to Gonjang Monastery, stood at Natu La at 14,140 ft, woke up to snow peaks outside the window in Lachung, walked through Yumthang Valley with wild primulas everywhere, and drove up to Zero Point, where the road ends in snow. A bowl of hot Maggi up there was the best thing I ate all week.",
    places: ["Gangtok", "Natu La", "Lachung", "Yumthang Valley", "Zero Point"],
    cover: "/travels/sikkim-2026/cover.jpg",
    photos: [
      {
        src: "/travels/sikkim-2026/1.jpg",
        alt: "A yellow sign reading 'Welcome you to Natu La, Alt 14140 ft' in the snow, with a crowd and red-roofed buildings behind",
        caption: "Natu La, 14,140 ft up and freezing",
      },
      {
        src: "/travels/sikkim-2026/2.jpg",
        alt: "The red and gold gateway of Gonjang Monastery in Gangtok over a wet hill road, with clouds over the valley behind",
        caption: "The gate to Gonjang Monastery, Gangtok, on a rainy morning",
      },
      {
        src: "/travels/sikkim-2026/3.jpg",
        alt: "Inside the prayer hall of Gonjang Monastery: a golden statue, silk banners, a chandelier and a large drum",
        caption: "Inside Gonjang Monastery, quiet and full of colour",
      },
      {
        src: "/travels/sikkim-2026/4.jpg",
        alt: "View through an open window over the rooftops of Lachung, a river valley and snow-capped mountains under a cloudy blue sky",
        caption: "The view from our window in Lachung",
      },
      {
        src: "/travels/sikkim-2026/5.jpg",
        alt: "Yumthang Valley: a meadow with purple flowers and boulders, a line of dark fir trees and snowy peaks half-hidden in cloud",
        caption: "Yumthang Valley, with the peaks hiding in the clouds",
      },
      {
        src: "/travels/sikkim-2026/6.jpg",
        alt: "Close-up of a round cluster of purple primula flowers growing between rocks",
        caption: "Wild primulas, all over the valley floor",
      },
      {
        src: "/travels/sikkim-2026/7.jpg",
        alt: "Pale blue and white hydrangea flowers among wet green leaves",
        caption: "Hydrangeas along the way",
      },
      {
        src: "/travels/sikkim-2026/8.jpg",
        alt: "A huge snow-covered slope dotted with people under a deep blue sky at Zero Point",
        caption: "Zero Point, where the road ends and the snow begins",
      },
      {
        src: "/travels/sikkim-2026/9.jpg",
        alt: "Shatakshi standing on a small wooden bridge hung with prayer flags, over a stream, with snowfields behind",
        caption: "On the prayer-flag bridge at Zero Point",
      },
      {
        src: "/travels/sikkim-2026/10.jpg",
        alt: "A hand holding a foil bowl of Maggi noodles with a fork, with snowy mountains and parked cars behind",
        caption: "Hot Maggi in the cold. Best meal of the trip.",
      },
      {
        src: "/travels/sikkim-2026/11.jpg",
        alt: "A fluffy black, white and tan dog sitting on the road, looking down",
        caption: "A friend we made along the way",
      },
    ],
    sortDate: "2026-04",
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
