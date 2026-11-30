import type { Project } from "@/data/projects";
import { projectLabels } from "@/data/site";
import { RollLink } from "./roll-link";

export function ProjectOverview({ project }: { project: Project }) {
  const details = [
    { label: projectLabels.client, values: [project.client] },
    { label: projectLabels.services, values: project.services ?? project.tags },
    { label: projectLabels.year, values: [project.year] },
  ];

  return (
    <section className="project-overview dark">
      <h2 className="mono label">{projectLabels.overview}</h2>
      <div className="overview-body">
        <div className="overview-copy" data-reveal>
          {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="project-details">
          <dl data-reveal>
            {details.filter(({ values }) => values.some(Boolean)).map(({ label, values }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="mono label">{values.join(" / ")}</dd>
              </div>
            ))}
          </dl>
          {project.onlineUrl && (
            <RollLink className="mono pill-link" link={{ label: "View Online", href: project.onlineUrl }} />
          )}
        </div>
      </div>
    </section>
  );
}
