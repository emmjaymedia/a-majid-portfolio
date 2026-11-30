import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { WorkHero } from "@/components/work-hero";
import { projects } from "@/data/projects";
import { work } from "@/data/site";

export const metadata: Metadata = { title: "Work", description: work.summary };

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <ProjectGrid projects={projects} priority />
    </>
  );
}
