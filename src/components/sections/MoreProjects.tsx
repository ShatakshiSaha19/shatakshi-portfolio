import type { MinorProject } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import dynamic from "next/dynamic";

const HoverPreviewList = dynamic(() => import("./HoverPreviewList").then((m) => m.HoverPreviewList));

export function MoreProjects({ rows }: { rows: (MinorProject & { hasPreview: boolean })[] }) {
  return (
    <section id="more" data-section="more" aria-labelledby="more-title" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          id="more-title"
          index="03"
          file="more projects"
          similarity="0.91"
          title={
            <>
              Also in the index<span className="text-accent-text">.</span>
            </>
          }
          aside={<span className="font-mono text-xs">hover to preview · click to expand</span>}
        />
        <div className="mt-14 md:mt-20">
          <HoverPreviewList rows={rows} />
        </div>
      </div>
    </section>
  );
}
