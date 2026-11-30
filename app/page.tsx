import { BrandHero } from "@/components/brand-hero";
import { ProfilePanel } from "@/components/profile-panel";
import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/data/projects";
import { home } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <BrandHero intro={home.intro} />
      <ProjectGrid projects={projects.slice(0, home.featuredCount)} priority />
      <ProfilePanel />
    </>
  );
}
