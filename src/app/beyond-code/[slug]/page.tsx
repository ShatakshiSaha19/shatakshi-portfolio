import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/sections/Navbar";
import { Gallery } from "@/components/travel/Gallery";
import { TripVisual } from "@/components/travel/TripVisual";
import { RetrievalLabel } from "@/components/ui/RetrievalLabel";
import { identity } from "@/data/portfolio";
import { getTrip, trips } from "@/data/travels";
import { resolveTrip } from "@/lib/travel-assets";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => trips.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const trip = getTrip((await params).slug);
  if (!trip) return {};
  const title = `${trip.title}: ${trip.location}`;
  return {
    title,
    description: trip.story,
    alternates: { canonical: `/beyond-code/${trip.slug}` },
    openGraph: { title: `${title} · ${identity.name}`, description: trip.story, url: `/beyond-code/${trip.slug}` },
  };
}

export default async function TripPage({ params }: Params) {
  const base = getTrip((await params).slug);
  if (!base) notFound();
  // gallery images are only resolved (and shipped) on the trip's own page
  const trip = await resolveTrip(base, true);
  const i = trips.findIndex((t) => t.slug === trip.slug);
  // no wrap-around: the first trip only links forward, the last only back
  const links: [string, (typeof trips)[number]][] = [];
  if (trips[i - 1]) links.push(["previous trip", trips[i - 1]]);
  if (trips[i + 1]) links.push(["next trip", trips[i + 1]]);

  return (
    <>
      <Navbar />
      <main id="main" data-section="travels" className="px-5 pb-16 pt-28 md:px-10 md:pt-36">
        <article className="mx-auto max-w-[1400px]">
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-xs text-muted">
            <Link href="/beyond-code" className="inline-flex min-h-11 items-center hover:text-fg">
              ← All trips
            </Link>
          </nav>

          <div className="border-t border-line pt-6">
            <RetrievalLabel file="college trip" />
          </div>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.03em]">{trip.title}</h1>

          <div
            className="relative mt-10 max-w-[960px] overflow-hidden rounded-2xl border border-line bg-surface"
            style={{ aspectRatio: trip.coverImage.width && trip.coverImage.height ? trip.coverImage.width / trip.coverImage.height : 4 / 3 }}
          >
            <TripVisual
              image={trip.coverImage}
              alt={`Cover photo: ${trip.title}, ${trip.location}`}
              label={trip.location}
              seed={trip.slug}
              sizes="(min-width: 1040px) 960px, 100vw"
              priority
            />
          </div>

          <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-14">
            <dl className="col-span-12 grid grid-cols-1 border-t border-line font-mono text-sm sm:grid-cols-2 md:col-span-4 md:grid-cols-1">
              {[
                ["Date", trip.date],
                ["Location", trip.location],
                ["Photos", String(trip.photos.length)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line py-3 pr-4 md:pr-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right text-fg">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="col-span-12 text-pretty text-xl leading-relaxed md:col-span-7 md:col-start-6 md:text-2xl md:leading-[1.55]">
              {trip.story}
            </p>
          </div>

          <section aria-labelledby="gallery-title" className="mt-20 md:mt-28">
            <h2 id="gallery-title" className="mb-6 flex items-baseline justify-between border-t border-line pt-6">
              <span className="font-display text-4xl md:text-5xl">Gallery</span>
              <span className="font-mono text-[0.68rem] text-muted">click a photo · ← → to browse · esc to close</span>
            </h2>
            <Gallery photos={trip.photos} tripTitle={trip.title} seed={trip.slug} />
          </section>

          {links.length > 0 && (
          <nav
            aria-label="More trips"
            className={`mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line ${links.length > 1 ? "sm:grid-cols-2" : ""}`}
          >
            {links.map(([label, trip]) => {
              return (
                <Link
                  key={label}
                  href={`/beyond-code/${trip.slug}`}
                  className={`group bg-bg p-6 transition-colors hover:bg-surface md:p-8 ${label === "next trip" ? "text-right" : ""}`}
                >
                  <span className="font-mono text-[0.68rem] text-muted">
                    {label === "next trip" ? `${label} →` : `← ${label}`}
                  </span>
                  <span className="mt-2 block font-display text-3xl group-hover:text-accent-text">{trip.title}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {trip.location} · {trip.date}
                  </span>
                </Link>
              );
            })}
          </nav>
          )}

          <footer className="mt-16 border-t border-line pt-6">
            <Link href="/#projects" className="group inline-flex items-center gap-2 font-display text-3xl hover:text-accent-text md:text-4xl">
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
                ←
              </span>{" "}
              Back to work
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
