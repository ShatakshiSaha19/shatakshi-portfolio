"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

type Props = { href: string; slug: string; title: string; location: string; date: string; children: ReactNode };

const canTilt = () =>
  matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Bento "memory" card: cover zooms, card tilts slightly, accent border glows on hover/focus. */
export function MemoryCard({ href, slug, title, location, date, children }: Props) {
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !canTilt()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg)`;
  };
  const leave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <Link
      href={href}
      data-cursor="view"
      onPointerMove={move}
      onPointerLeave={leave}
      aria-label={`${title}, ${location}, ${date}: open trip`}
      className="memory-card group relative block h-full min-h-[22rem] overflow-hidden rounded-2xl border border-line bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-out md:min-h-0"
    >
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]">
        {children}
      </div>
      {/* legibility scrim */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#ede8df] md:p-6">
        <div className="min-w-0">
          <p className="font-mono text-[0.68rem] text-[#ede8df]/75">trips/{slug}.md</p>
          <h3 className="mt-2 truncate font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1]">{title}</h3>
          <p className="mt-2 text-sm text-[#ede8df]/80">
            {location} · {date}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-[#ede8df]/30 transition-colors duration-300 group-hover:border-[#c6ff3d] group-hover:bg-[#c6ff3d] group-hover:text-[#0b0b0f] sm:flex"
        >
          ↗
        </span>
      </div>
    </Link>
  );
}
