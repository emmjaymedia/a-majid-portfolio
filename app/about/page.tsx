import type { Metadata } from "next";
import { AboutBio } from "@/components/about-bio";
import { AboutImage } from "@/components/about-image";
import { BrandHero } from "@/components/brand-hero";
import { ProfilePanel } from "@/components/profile-panel";
import { about } from "@/data/site";

export const metadata: Metadata = { title: "About", description: about.bio[0] };

export default function AboutPage() {
  return (
    <>
      <BrandHero intro={about.intro} />
      <AboutBio />
      <AboutImage />
      <ProfilePanel experience />
    </>
  );
}
