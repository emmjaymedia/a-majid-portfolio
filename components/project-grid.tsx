import type { Project } from "@/data/projects";
import { ProjectCard } from "./project-card";

export function ProjectGrid({ projects, heading, priority = false }: {
  projects: Project[];
  heading?: string;
  priority?: boolean;
}) {
  return (
    <section className={heading ? "related-projects" : undefined} aria-label={heading ?? "Projects"}>
      {heading && <h2 className="mono label">{heading}</h2>}
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard project={project} key={project.slug} priority={priority && index < 2} nested={Boolean(heading)} />
        ))}
      </div>
    </section>
  );
}
