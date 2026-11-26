import type { Project } from "@/data/resume";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function FeaturedCaseStudy({ project }: { project: Project }) {
  return (
    <Reveal className="h-full">
      <ProjectCard project={project} />
    </Reveal>
  );
}
