"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { activeSection } from "@/lib/store";

/** Tracks which [data-section] is in the middle of the viewport. Feeds the navbar + embedding field. */
export function SectionObserver() {
  const pathname = usePathname(); // layout persists across routes: re-scan on navigation
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) activeSection.set(e.target.getAttribute("data-section") || "hero");
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
