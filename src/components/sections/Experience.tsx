import { education, experience } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import dynamic from "next/dynamic";

const Timeline = dynamic(() => import("./Timeline").then((m) => m.Timeline));

export function Experience() {
  return (
    <section
      id="experience"
      data-section="experience"
      aria-labelledby="experience-title"
      className="px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          id="experience-title"
          index="04"
          file="timeline.md"
          similarity="0.94"
          title={
            <>
              The training data<span className="text-accent-text">.</span>
            </>
          }
          aside={<span className="font-mono text-xs">experience + education · newest first</span>}
        />
        <div className="mt-16 md:mt-24">
          <Timeline items={[...experience, ...education]} />
        </div>
      </div>
    </section>
  );
}
