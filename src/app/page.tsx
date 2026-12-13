import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Navbar } from "@/components/sections/Navbar";
import { Work } from "@/components/sections/Work";
import { certifications, featuredProjects, identity, minorProjects } from "@/data/portfolio";
import { publicFileExists } from "@/lib/assets";
import dynamic from "next/dynamic";

// below-the-fold client sections get their own chunks (still server-rendered)
const Skills = dynamic(() => import("@/components/sections/Skills").then((m) => m.Skills));
const Contact = dynamic(() => import("@/components/sections/Contact").then((m) => m.Contact));

/*
 * Image files are checked at build time: anything missing in /public falls back to a
 * coded placeholder (mock UI, generated tile), so the site never shows a broken image.
 */
export default function Home() {
  const projects = featuredProjects.map((project) => ({
    project,
    shots: project.screenshots.filter((s) => publicFileExists(s.src)),
  }));
  const rows = minorProjects.map((p) => ({ ...p, hasPreview: publicFileExists(p.preview) }));
  const certs = certifications.map((c) => ({ ...c, hasImage: publicFileExists(c.image) }));

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About hasPhoto={publicFileExists(identity.photo)} />
        <Work projects={projects} />
        <MoreProjects rows={rows} />
        <Experience />
        <Skills />
        <Certifications certs={certs} />
        <Contact />
      </main>
    </>
  );
}
