import Image from "next/image";
import { about, identity } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export function About({ hasPhoto }: { hasPhoto: boolean }) {
  return (
    <section id="about" data-section="about" aria-labelledby="about-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          id="about-title"
          index="01"
          file="about"
          similarity="0.99"
          title={
            <>
              About <em className="text-muted">me.</em>
            </>
          }
        />

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-20">
          {/* photo — offset column for asymmetry */}
          <figure className="col-span-12 sm:col-span-6 md:col-span-4 md:col-start-1 lg:col-span-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-line bg-surface">
              {hasPhoto ? (
                <Image
                  src={identity.photo}
                  alt={`Portrait of ${identity.name}`}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`Placeholder portrait for ${identity.name}`}
                  className="flex h-full flex-col justify-between p-5"
                >
                  <span className="font-mono text-[0.65rem] text-muted">photo.jpg · pending upload</span>
                  <span className="font-display text-[7rem] italic leading-none text-fg/90">SS</span>
                  <span className="h-px w-full bg-line" />
                </div>
              )}
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[0.65rem] text-muted">
              <span>{identity.name}</span>
              <span>{identity.location}</span>
            </figcaption>
          </figure>

          <div className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-6 lg:col-start-6">
            <div className="space-y-6 text-lg leading-relaxed text-fg md:text-[1.3rem] md:leading-[1.6]">
              {about.bio.map((p, i) => (
                <p key={i} className={`text-pretty ${i > 0 ? "text-muted" : ""}`}>
                  {p}
                </p>
              ))}
            </div>

            {/* fact chips, laid out like document metadata */}
            <dl className="mt-12 grid grid-cols-1 border-t border-line font-mono text-sm sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
              {about.facts.map((f) => (
                <div
                  key={f.key}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3.5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6 md:odd:pr-0 md:even:border-l-0 md:even:pl-0 xl:odd:pr-6 xl:even:border-l xl:even:pl-6"
                >
                  <dt className="whitespace-nowrap text-muted">{f.key}</dt>
                  <dd className="text-right text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
