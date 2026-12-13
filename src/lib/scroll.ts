"use client";

import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth-scroll to an element id and move keyboard focus there. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis && !reduced()) {
    lenis.scrollTo(el, { offset: -88, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  }
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}

export function scrollToTop() {
  if (lenis && !reduced()) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  history.replaceState(null, "", location.pathname);
}
