import Image from "next/image";
import { Fragment } from "react";
import { about } from "@/data/site";
import { RollLink } from "./roll-link";

export function AboutBio() {
  return (
    <section className="about-bio">
      <div className="bio-copy dark">
        <h2 className="mono label">{about.bioHeading}</h2>
        <div data-reveal>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>
              {paragraph.split(about.bioName).map((text, index) => (
                <Fragment key={index}>
                  {index > 0 && <strong>{about.bioName}</strong>}
                  {text}
                </Fragment>
              ))}
            </p>
          ))}
        </div>
        <RollLink link={about.cv} className="mono pill-link" />
      </div>
      <div className="bio-portrait media" data-reveal>
        <Image {...about.portrait} sizes="(min-width: 1200px) 45vw, 96vw" />
      </div>
    </section>
  );
}
