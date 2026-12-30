import type { Media } from "./projects";

export type Film = Media & { poster: string };
export type Visual = (Media & { kind?: "image" }) | (Film & { kind: "video" });

export type Block =
  | { type: "visual"; visual: Visual }
  | { type: "row"; visuals: Visual[] }
  | { type: "heading"; label: string; title: string }
  | { type: "panel"; label: string; title: string; body: string[] };

export type AsideNote =
  | { kind: "quote"; text: string; name: string; role: string; avatar: Media }
  | { kind: "stat"; value: string; text: string }
  | { kind: "text"; text: string };

export type Chapter = {
  id: string;
  label: string;
  tags: string[];
  note: AsideNote;
  blocks: Block[];
};

export type CaseStudy = {
  /** The project’s own colour, for labels and figures. */
  accent: string;
  logo: Media;
  tagline: string[];
  lede: string;
  film: Film;
  statement: string;
  overview: string[];
  meta: { label: string; value: string }[];
  services: string[];
  chapters: Chapter[];
  launch: { heading: { label: string; title: string }; blocks: Block[] };
  learnings: { heading: string; items: { title: string; text: string }[] };
};
