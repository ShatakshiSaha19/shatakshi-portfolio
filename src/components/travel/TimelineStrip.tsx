"use client";

import { scrollToId } from "@/lib/scroll";

type Item = { slug: string; title: string; date: string };

/** Horizontal strip of trips in date order; each jumps to its card. */
export function TimelineStrip({ items }: { items: Item[] }) {
  return (
    <nav aria-label="Trips by date" className="relative -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" data-lenis-prevent>
      <ol className="flex min-w-max items-start gap-0 border-t border-line">
        {items.map((t, i) => (
          <li key={t.slug} className="relative pr-10 pt-5 md:pr-16">
            <span aria-hidden="true" className="absolute -top-[5px] left-0 size-[9px] rounded-full border border-line-strong bg-bg" />
            <a
              href={`#trip-${t.slug}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(`trip-${t.slug}`);
              }}
              className="group block"
            >
              <span className="block font-mono text-[0.65rem] text-muted tabular-nums">
                0{i + 1} · {t.date}
              </span>
              <span className="mt-1 block font-display text-xl transition-colors group-hover:text-accent-text">
                {t.title}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
