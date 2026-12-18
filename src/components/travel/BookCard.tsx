"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Fern, Flower, Leaf, Ridge } from "./NatureDoodles";

type Props = {
  href: string;
  index: number;
  title: string;
  location: string;
  date: string;
  places: string[];
  story: string;
  photoCount: number;
  /** width / height of the cover photo, so the whole photo shows. */
  coverAspect: number;
  /** The cover photo (fills its frame). */
  children: ReactNode;
};

// Cloth colour, foil colour and wildflower colour per journal.
const THEMES = [
  { cloth: "#2f4029", foil: "#d8c48e", flower: "#7f9fd1" },
  { cloth: "#25344a", foil: "#dcd3bd", flower: "#9a78cf" },
];

const INK = "#2b2a24";
const GREEN = "#5f7a3a";

/**
 * A trip as a travel journal. On wide screens the closed book opens when it scrolls into view:
 * the cover swings over on its spine to show the cover photo taped in on the left page and the
 * trip details on the right. On phones it is one tall page, and the cover swings off to the left.
 */
export function BookCard({ href, index, title, location, date, places, story, photoCount, coverAspect, children }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const theme = THEMES[index % THEMES.length];
  const no = String(index + 1).padStart(2, "0");
  const year = date.match(/\d{4}/)?.[0] ?? "";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOpen(true);
          io.disconnect();
        }
      },
      // opens once the book's top edge is past the middle of the screen, whatever its height
      { rootMargin: "0px 0px -45% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const coverArt = (
    <>
      <div className="absolute inset-[6%] rounded-[3px] border" style={{ borderColor: `${theme.foil}66` }} />
      <div className="relative flex h-full flex-col items-center justify-center px-[12%] text-center">
        <p className="font-mono text-[0.66rem] tracking-[0.3em] opacity-80">COLLEGE TRIP · NO. {no}</p>
        <Fern className="my-[7%] w-[22%] -rotate-[8deg]" color={theme.foil} />
        <p className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-none">{title}</p>
        <p className="mt-4 font-mono text-xs tracking-[0.25em] opacity-80">{year}</p>
      </div>
    </>
  );

  return (
    <Link
      ref={ref}
      href={href}
      data-open={open}
      data-cursor="view"
      aria-label={`${title}, ${location}, ${date}: open trip`}
      className="book group"
    >
      <div className="book-spread">
        {/* right page: details */}
        <div className="book-page book-page--right" style={{ color: INK }}>
          <Fern className="pointer-events-none absolute -right-2 -top-3 w-[24%] rotate-[18deg]" color={GREEN} />
          <div className="relative flex h-full flex-col px-6 pb-5 pt-5 md:p-[7%]">
            <p className="font-mono text-[0.68rem] tracking-wide" style={{ color: "#6d6656" }}>
              college trip · no. {no}
            </p>
            <h3 className="mt-3 font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">{title}</h3>
            <p className="mt-2 text-sm" style={{ color: "#5c5648" }}>
              {location} · {date}
            </p>
            {places.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 md:mt-[7%] md:block md:space-y-2" aria-label="Places">
                {places.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 font-display text-[clamp(1.15rem,1.7vw,1.6rem)] italic leading-tight">
                    <Leaf className="h-4 w-3 shrink-0 rotate-[35deg]" color={GREEN} />
                    {p}
                  </li>
                ))}
              </ul>
            )}
            <p className="hidden text-pretty text-[0.95rem] leading-relaxed xl:mt-[6%] xl:block" style={{ color: "#4a4538" }}>
              {story}
            </p>
            <div className="mt-auto pt-4 md:pt-8">
              <Ridge className="mb-3 h-8 w-full opacity-60" color={GREEN} />
              <p className="flex items-center justify-between font-mono text-[0.72rem]" style={{ color: "#5c5648" }}>
                <span>{photoCount} photos</span>
                <span className="inline-flex items-center gap-1.5 font-sans text-sm font-medium" style={{ color: INK }}>
                  <span className="border-b border-current">Open the album</span>
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* the cover: its inside is the left page, its outside is the closed book */}
        <div className="book-leaf">
          <div className="book-face book-face--inside book-page book-page--left">
            <Flower className="pointer-events-none absolute left-[7%] hidden md:block top-[6%] w-[9%] -rotate-12" color={theme.flower} />
            <Flower className="pointer-events-none absolute left-[15%] hidden md:block top-[12%] w-[5%] rotate-12" color={theme.flower} />
            <div className="relative flex h-full items-center justify-center px-8 pb-5 pt-8 md:p-[9%]">
              <figure className="polaroid relative w-full max-w-[30rem] -rotate-2 transition-transform duration-500 group-hover:-rotate-1">
                <span aria-hidden="true" className="tape -left-4 -top-2 -rotate-[28deg]" />
                <span aria-hidden="true" className="tape -right-4 -top-2 rotate-[24deg]" />
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: coverAspect }}>
                  {children}
                </div>
                <figcaption className="pt-3 text-center font-display text-lg italic md:text-xl" style={{ color: INK }}>
                  {title}, {year}
                </figcaption>
              </figure>
              <Leaf className="pointer-events-none absolute bottom-[7%] right-[8%] w-[9%] rotate-[50deg]" color={GREEN} />
            </div>
          </div>

          <div className="book-face book-face--cover book-cloth" style={{ backgroundColor: theme.cloth, color: theme.foil }} aria-hidden="true">
            {coverArt}
          </div>
        </div>

        {/* phones: a single-page journal whose cover swings open to the left */}
        <div className="book-flap md:hidden" aria-hidden="true">
          <div className="book-flap-face book-cloth" style={{ backgroundColor: theme.cloth, color: theme.foil }}>
            {coverArt}
          </div>
          <div className="book-flap-face book-flap-face--inside" />
        </div>
      </div>
    </Link>
  );
}
