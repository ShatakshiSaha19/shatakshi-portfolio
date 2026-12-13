import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { MemoryCard } from "@/components/travel/MemoryCard";
import { Reveal } from "@/components/travel/Reveal";
import { TimelineStrip } from "@/components/travel/TimelineStrip";
import { TripVisual } from "@/components/travel/TripVisual";
import { RetrievalLabel } from "@/components/ui/RetrievalLabel";
import { identity } from "@/data/portfolio";
import { trips, tripsByDate } from "@/data/travels";
import { resolveTrip } from "@/lib/travel-assets";

const description = "Trips, people and places from my college years: the moments between the commits.";

export const metadata: Metadata = {
  title: "Beyond Code",
  description,
  alternates: { canonical: "/beyond-code" },
  openGraph: { title: `Beyond Code · ${identity.name}`, description, url: "/beyond-code", type: "website" },
  twitter: { card: "summary_large_image", title: `Beyond Code · ${identity.name}`, description },
};

// Bento rhythm, repeating every 5 cards (one column on mobile).
const SPANS = [
  "md:col-span-4 md:row-span-2",
  "md:col-span-2 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-3 md:row-span-2",
  "md:col-span-3 md:row-span-2",
];

export default async function BeyondCodePage() {
  const resolved = await Promise.all(trips.map((t) => resolveTrip(t)));

  return (
    <>
      <Navbar />
      <main id="main" data-section="travels" className="px-5 pb-16 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-[1400px]">
          <header className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-line pt-6 md:pt-8">
            <div className="col-span-12 flex items-start justify-between gap-4">
              <RetrievalLabel file="life/travels.md" similarity="0.99" />
              <span className="font-mono text-[0.72rem] text-muted" aria-hidden="true">
                [personal]
              </span>
            </div>
            <h1 className="col-span-12 font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.86] tracking-[-0.035em] md:col-span-9">
              Beyond <em className="text-muted">Code</em>
              <span className="text-accent-text">.</span>
            </h1>
            <p className="col-span-12 max-w-md self-end text-pretty text-lg text-muted md:col-span-3 md:pb-4">{description}</p>
          </header>

          <div className="mt-14 md:mt-20">
            <TimelineStrip items={tripsByDate().map(({ slug, title, date }) => ({ slug, title, date }))} />
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:auto-rows-[clamp(190px,21vw,300px)] md:grid-cols-6 md:gap-5">
            {resolved.map((t, i) => (
              <li key={t.slug} id={`trip-${t.slug}`} data-anchor className={SPANS[i % SPANS.length]}>
                <Reveal index={i} className="h-full">
                  <MemoryCard href={`/beyond-code/${t.slug}`} slug={t.slug} title={t.title} location={t.location} date={t.date}>
                    <TripVisual
                      image={t.coverImage}
                      alt={`Cover photo: ${t.title}, ${t.location}`}
                      label={t.location}
                      seed={t.slug}
                      priority={i === 0}
                      sizes={i % 5 === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                    />
                  </MemoryCard>
                </Reveal>
              </li>
            ))}
          </ul>

          <footer className="mt-24 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
            <Link href="/#projects" className="group inline-flex items-center gap-2 font-display text-3xl hover:text-accent-text md:text-4xl">
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
                ←
              </span>{" "}
              Back to work
            </Link>
            <p className="font-mono text-[0.68rem] text-muted">
              {trips.length} memories indexed · stored outside the professional corpus
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
