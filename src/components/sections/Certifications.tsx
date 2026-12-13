import type { Certification } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import dynamic from "next/dynamic";

const CertCard = dynamic(() => import("./CertCard").then((m) => m.CertCard));

export function Certifications({ certs }: { certs: (Certification & { hasImage: boolean })[] }) {
  return (
    <section
      id="certifications"
      data-section="certifications"
      aria-labelledby="certs-title"
      className="px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          id="certs-title"
          index="06"
          file="credentials.json"
          similarity="0.90"
          title={
            <>
              Verified sources<span className="text-accent-text">.</span>
            </>
          }
          aside={<span className="font-mono text-xs">{certs.length} credentials · click to open</span>}
        />
        <ul className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-2 lg:grid-cols-12">
          {certs.map(({ hasImage, ...c }, i) => (
            <CertCard
              key={c.id}
              c={c}
              hasImage={hasImage}
              className={i % 2 === 0 ? "lg:col-span-6" : "lg:col-span-5 lg:col-start-8 lg:mt-24"}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
