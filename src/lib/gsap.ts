"use client";

import type { gsap as GSAP } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

type Loaded = { gsap: typeof GSAP; ScrollTrigger: typeof ST };
let promise: Promise<Loaded> | null = null;

/** GSAP + ScrollTrigger, loaded on first use so they stay out of the critical JS path. */
export function loadGsap(): Promise<Loaded> {
  promise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  });
  return promise;
}
