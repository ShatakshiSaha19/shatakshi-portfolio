import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { BookCard } from "@/components/travel/BookCard";
import { TimelineStrip } from "@/components/travel/TimelineStrip";
import { TripVisual } from "@/components/travel/TripVisual";
import { RetrievalLabel } from "@/components/ui/RetrievalLabel";
import { identity } from "@/data/portfolio";
import { trips, tripsByDate } from "@/data/travels";
import { resolveTrip } from "@/lib/travel-assets";

const description = "Trips and places from my college years, away from the screen.";

export const metadata: Metadata = {
  title: "Beyond Code",
  description,
  alternates: { canonical: "/beyond-code" },
  openGraph: { title: `Beyond Code · ${identity.name}`, description, url: "/beyond-code", type: "website" },
  twitter: { card: "summary_large_image", title: `Beyond Code · ${identity.name}`, description },
};

export default async function BeyondCodePage() {
  const resolved = await Promise.all(trips.map((t) => resolveTrip(t)));

  return (
    <>
      <Navbar />
      <main id="main" data-section="travels" className="overflow-x-clip px-5 pb-16 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-[1400px]">
          <header className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-line pt-6 md:pt-8">
            <div className="col-span-12 flex items-start justify-between gap-4">
              <RetrievalLabel file="beyond code" />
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

          <ul className="mx-auto mt-12 flex max-w-[1180px] flex-col gap-16 md:mt-20 md:gap-28">
            {resolved.map((t, i) => (
              <li key={t.slug} id={`trip-${t.slug}`} data-anchor>
                <BookCard
                  href={`/beyond-code/${t.slug}`}
                  index={i}
                  title={t.title}
                  location={t.location}
                  date={t.date}
                  places={t.places ?? []}
                  story={t.story}
                  photoCount={trips[i].photos.length}
                  coverAspect={t.coverImage.width && t.coverImage.height ? t.coverImage.width / t.coverImage.height : 4 / 3}
                >
                  <TripVisual
                    image={t.coverImage}
                    alt={`Cover photo: ${t.title}, ${t.location}`}
                    label={t.location}
                    seed={t.slug}
                    priority={i === 0}
                    sizes="(min-width: 768px) 480px, 90vw"
                  />
                </BookCard>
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
          </footer>
        </div>
      </main>
    </>
  );
}
