import type { CSSProperties } from "react";
import Image from "next/image";
import type { Block, CaseStudy as Study, Chapter, Visual } from "@/data/case-study";
import type { Project } from "@/data/projects";
import { CaseVideo } from "./case-video";

const ratio = (visual: Visual) => ({ "--ratio": `${visual.width} / ${visual.height}`, "--grow": visual.width / visual.height }) as CSSProperties;

function VisualCard({ visual, sizes, preload = false }: { visual: Visual; sizes: string; preload?: boolean }) {
  return (
    <figure className="media media-scroll cs-visual" style={ratio(visual)} data-reveal>
      {visual.kind === "video"
        ? <CaseVideo film={visual} preload={preload} />
        : <Image src={visual.src} width={visual.width} height={visual.height} alt={visual.alt} sizes={sizes} preload={preload} />}
    </figure>
  );
}

function BlockView({ block, wide = false }: { block: Block; wide?: boolean }) {
  const full = wide ? "(min-width: 810px) 90vw, 96vw" : "(min-width: 1200px) 68vw, (min-width: 810px) 70vw, 96vw";
  switch (block.type) {
    case "visual":
      return <VisualCard visual={block.visual} sizes={full} />;
    case "row":
      return (
        <div className="cs-row">
          {block.visuals.map((visual) => (
            <VisualCard key={visual.src} visual={visual} sizes={wide ? "(min-width: 810px) 45vw, 96vw" : "(min-width: 810px) 35vw, 96vw"} />
          ))}
        </div>
      );
    case "heading":
      return (
        <header className="cs-heading" data-reveal>
          <p className="mono label">{block.label}</p>
          <h3>{block.title}</h3>
        </header>
      );
    case "panel":
      return (
        <article className="cs-panel dark" data-reveal>
          <p className="mono label">{block.label}</p>
          <div className="cs-panel-body">
            <h3>{block.title}</h3>
            <div>{block.body.map((text) => <p key={text}>{text}</p>)}</div>
          </div>
        </article>
      );
  }
}

function Aside({ study, chapter }: { study: Study; chapter: Chapter }) {
  const { note } = chapter;
  return (
    <aside className="cs-aside" aria-label={`${chapter.label} notes`}>
      <div className="cs-aside-top">
        <img className="cs-logo" src={study.logo.src} width={study.logo.width} height={study.logo.height} alt={study.logo.alt} />
        <p className="mono label cs-chapter-label">{chapter.label}</p>
        <ul className="cs-tags">{chapter.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
      <div className="cs-note">
        {note.kind === "stat" && <strong className="cs-stat">{note.value}</strong>}
        {note.kind === "quote"
          ? (
            <figure>
              <blockquote>{note.text}</blockquote>
              <figcaption>
                <Image src={note.avatar.src} width={note.avatar.width} height={note.avatar.height} alt="" sizes="40px" />
                <span><strong>{note.name}</strong>{note.role}</span>
              </figcaption>
            </figure>
          )
          : <p>{note.text}</p>}
      </div>
    </aside>
  );
}

export function CaseStudy({ project, study }: { project: Project; study: Study }) {
  return (
    <article className="case-study" style={{ "--project-accent": study.accent } as CSSProperties}>
      <section className="cs-hero" aria-labelledby="case-title">
        <h1 id="case-title" className="display-title cs-title hero-enter">
          <span>{project.title}</span>
          {study.tagline.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <p className="cs-lede hero-enter">{study.lede}</p>
        <figure className="media cs-visual cs-film" style={ratio(study.film)}>
          <CaseVideo film={study.film} preload />
        </figure>
      </section>

      <section className="cs-intro" aria-label="Overview">
        <h2 className="cs-statement" data-reveal>{study.statement}</h2>
        <div className="cs-intro-body" data-reveal>
          <div className="cs-overview">{study.overview.map((text) => <p key={text}>{text}</p>)}</div>
          <dl className="cs-meta">
            {study.meta.map(({ label, value }) => (
              <div key={label}>
                <dt className="mono label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt className="mono label">Services</dt>
              <dd>{study.services.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      {study.chapters.map((chapter) => (
        <section className="cs-chapter" id={chapter.id} key={chapter.id} aria-label={chapter.label}>
          <Aside study={study} chapter={chapter} />
          <div className="cs-stack">
            {chapter.blocks.map((block, index) => <BlockView block={block} key={index} />)}
          </div>
        </section>
      ))}

      <section className="cs-launch" aria-label={study.launch.heading.label}>
        <header className="cs-heading cs-heading-wide" data-reveal>
          <p className="mono label">{study.launch.heading.label}</p>
          <h3>{study.launch.heading.title}</h3>
        </header>
        {study.launch.blocks.map((block, index) => <BlockView block={block} key={index} wide />)}
      </section>

      <section className="cs-learnings" aria-labelledby="learnings-title">
        <h2 id="learnings-title" className="cs-statement" data-reveal>{study.learnings.heading}</h2>
        <ol>
          {study.learnings.items.map((item, index) => (
            <li key={item.title} data-reveal>
              <span className="mono label">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
