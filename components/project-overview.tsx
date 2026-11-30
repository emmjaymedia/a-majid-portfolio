import type { Project } from "@/data/projects";
import { projectLabels } from "@/data/site";

export function ProjectOverview({ project }: { project: Project }) {
  const details = [
    { label: projectLabels.client, values: [project.client] },
    { label: projectLabels.services, values: project.tags },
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
        </div>
      </div>
    </section>
  );
}
