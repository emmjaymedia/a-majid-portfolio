import Image from "next/image";
import { about } from "@/data/site";

export function AboutImage() {
  return (
    <div className="about-image media media-scroll" data-reveal>
      <Image {...about.wide} sizes="(min-width: 1200px) 90vw, 96vw" />
    </div>
  );
}
