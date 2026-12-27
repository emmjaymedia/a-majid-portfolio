import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectGrid } from "@/components/project-grid";
import { ProjectHero } from "@/components/project-hero";
import { ProjectOverview } from "@/components/project-overview";
import { projects } from "@/data/projects";
import { projectLabels } from "@/data/site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project.title, description: project.description[0] };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const related = project.related.flatMap((slug) => projects.find((item) => item.slug === slug) ?? []);

  if (project.caseStudy) {
    return (
      <>
        <CaseStudy project={project} study={project.caseStudy} />
        <ProjectGrid projects={related} heading={projectLabels.more} />
      </>
    );
  }

  return (
    <>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      {project.gallery.length > 0 && <ProjectGallery images={project.gallery} pairCount={project.galleryPairCount} />}
      <ProjectGrid projects={related} heading={projectLabels.more} />
    </>
  );
}
