import type { CSSProperties } from "react";
import Image from "next/image";
import { workDeck } from "@/data/projects";
import { work } from "@/data/site";

export function WorkHero() {
  return (
    <section className="work-hero">
      <div className="work-intro">
        <h1 className="display-title hero-enter">{work.title.map((line) => <span key={line}>{line}</span>)}</h1>
        <p className="hero-enter">
          {work.emphasis.map(({ text, emphasis }) => emphasis ? <strong key={text}>{text}</strong> : <span key={text}>{text}</span>)}
        </p>
      </div>
      <div className="work-deck hero-enter" aria-hidden="true">
        <div className="work-deck-tilt">
          <div className="work-deck-wheel">
            {workDeck.map((item, index) => (
              <Image
                {...item}
                key={item.src}
                sizes="(max-width: 809px) 22vw, 12vw"
                className="work-deck-image"
                style={{ "--angle": `${(index / workDeck.length) * 360}deg` } as CSSProperties}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
