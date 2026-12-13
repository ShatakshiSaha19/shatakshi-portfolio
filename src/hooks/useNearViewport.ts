"use client";

import { useEffect, useState, type RefObject } from "react";

/** Flips to true (once) when the element comes within `margin` of the viewport. */
export function useNearViewport(ref: RefObject<Element | null>, margin = "50% 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}
