import type { CSSProperties } from "react";
import Image from "next/image";
import type { Media } from "@/data/projects";

export function ProjectGallery({ images }: { images: Media[] }) {
  const pair = images.slice(0, 2);
  const wide = images.slice(2);

  return (
    <section className="project-gallery" aria-label="Project gallery">
      <div className="gallery-pair">
        {pair.map((item) => (
          <div key={item.src} className="media media-scroll" style={item.width > item.height ? { aspectRatio: "16 / 9" } : undefined} data-reveal>
            <Image {...item} sizes="(max-width: 809px) 96vw, 45vw" />
          </div>
        ))}
      </div>
      {wide.map((item) => (
        <div key={item.src} className="media gallery-wide media-scroll" style={{ "--image-ratio": `${item.width} / ${item.height}` } as CSSProperties} data-reveal>
          <Image {...item} sizes="(min-width: 1200px) 90vw, 96vw" />
        </div>
      ))}
    </section>
  );
}
