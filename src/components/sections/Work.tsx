import type { FeaturedProject } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import dynamic from "next/dynamic";

// below the fold: own chunk, still server-rendered
const ProjectShowcase = dynamic(() => import("./ProjectShowcase").then((m) => m.ProjectShowcase));

type Props = { projects: { project: FeaturedProject; shots: { src: string; alt: string }[] }[] };

export function Work({ projects }: Props) {
  return (
    <section id="work" data-section="work" aria-labelledby="work-title" className="px-5 py-24 md:px-10 md:py-36">
      {/* alias so /#projects (used by "Back to work" links) lands here too */}
      <span id="projects" data-anchor aria-hidden="true" className="block" />
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          id="work-title"
          index="02"
          file="projects.md"
          similarity="0.97"
          title={
            <>
              Selected work, <em className="text-muted">ranked by relevance.</em>
            </>
          }
          aside={<span className="font-mono text-xs">top_k = 2 · sorted by score</span>}
        />
        <div className="mt-20 space-y-32 md:mt-28 md:space-y-48">
          {projects.map(({ project, shots }, i) => (
            <ProjectShowcase key={project.id} project={project} shots={shots} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
