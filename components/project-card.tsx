import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { RollText } from "./roll-link";

export function ProjectCard({ project, priority = false, nested = false }: { project: Project; priority?: boolean; nested?: boolean }) {
  const Heading = nested ? "h3" : "h2";

  return (
    <article className={priority ? "project-card card-load" : "project-card"} data-reveal="card">
      <Link href={`/projects/${project.slug}`} className="project-card-link" data-image-fit={project.thumbnailBackground ? "contain" : undefined}>
        <div className="card-image" style={{ background: project.thumbnailBackground }}>
          <Image {...project.thumbnail} style={project.thumbnailBackground ? { objectFit: "contain" } : undefined} sizes="(max-width: 809px) 95vw, (max-width: 1199px) 50vw, 45vw" preload={priority} />
        </div>
        <div className="card-heading">
          <Heading><RollText label={project.title} /></Heading>
          <span className="card-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <ul className="card-tags" aria-label="Services">
          {project.tags.map((tag) => <li className="mono" key={tag}>{tag}</li>)}
        </ul>
      </Link>
    </article>
  );
}
