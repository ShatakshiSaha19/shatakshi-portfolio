"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";
import { loadGsap } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";
import { paletteOpen } from "@/lib/store";

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Desktop (fine pointer) only: touch devices keep native momentum scrolling. Off for reduced motion.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();

  useEffect(() => {
    if (reduce || !fine) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95, autoRaf: false });
    setLenis(lenis);
    let cancelled = false;
    let detach = () => {};
    // drive Lenis from GSAP's ticker so ScrollTrigger reads the same frame
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      detach = () => gsap.ticker.remove(tick);
    });

    const unsub = paletteOpen.subscribe(() => (paletteOpen.get() ? lenis.stop() : lenis.start()));

    // honour an initial #hash once layout settles
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) requestAnimationFrame(() => lenis.scrollTo(el as HTMLElement, { offset: -88, immediate: true }));
    }

    return () => {
      cancelled = true;
      unsub();
      detach();
      lenis.destroy();
      setLenis(null);
    };
  }, [reduce, fine]);

  return null;
}
