import Image from "next/image";
import { site, type Intro, type IntroPart } from "@/data/site";

function IntroText({ lines }: { lines: IntroPart[][] }) {
  return lines.map((line, index) => (
    <span className="intro-line" key={index}>
      {line.map(({ text, emphasis }) => emphasis ? <strong key={text}>{text}</strong> : <span key={text}>{text}</span>)}
      {index < lines.length - 1 ? " " : null}
    </span>
  ));
}

export function BrandHero({ intro }: { intro: Intro }) {
  return (
    <section className="brand-hero">
      <h1 className="hero-enter">
        <span className="sr-only">{site.name}</span>
        <Image {...site.wordmark} sizes="90vw" className="wordmark" preload />
      </h1>
      <div className="intro hero-enter">
        <p className="intro-side"><IntroText lines={intro.first} /></p>
        <p className="intro-side"><IntroText lines={intro.second} /></p>
        <p className="intro-compact"><IntroText lines={intro.compact} /></p>
      </div>
    </section>
  );
}
