import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="project-hero">
      <h1 className="display-title hero-enter">{project.title}</h1>
      <div className="project-cover media media-scroll" data-reveal>
        <Image {...project.cover} sizes="(min-width: 1200px) 90vw, 96vw" preload />
      </div>
    </section>
  );
}
