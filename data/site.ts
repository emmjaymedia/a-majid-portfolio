import type { Media } from "./projects";

export type SiteLink = { label: string; href: string };
export type IntroPart = { text: string; emphasis?: boolean };
export type Intro = { first: IntroPart[][]; second: IntroPart[][]; compact: IntroPart[][] };

const part = (text: string, emphasis = false): IntroPart => ({ text, emphasis });
const objective = [
  [part("I design "), part("strategic", true), part(" digital experiences")],
  [part("that turn "), part("attention", true), part(" into "), part("action", true), part(".")],
];

export const site = {
  name: "Abdulmajid A.",
  brand: "Abdulmajid A.™",
  wordmark: { src: "/media/abdulmajid-a.svg", width: 1470, height: 250, alt: "" } satisfies Media,
  email: { label: "abdulmajidabdurrahim@yahoo.com", href: "mailto:abdulmajidabdurrahim@yahoo.com" },
  phone: { label: "+974 5134 3350", href: "tel:+97451343350" },
  talk: "Let’s talk",
  copyright: "©2026",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ] satisfies SiteLink[],
  socials: [
    { label: "X (Twitter)", href: "https://x.com/designby_mj?s=11" },
    { label: "Instagram", href: "https://www.instagram.com/abdulmajidabdurrahim?stkn=NThvYXZ3bmZyZ2M1&utm_source=qr" },
    { label: "GitHub", href: "https://github.com/emmjaymedia" },
  ],
  footerLabels: { socials: "Socials", menu: "Menu", contact: "Contact", top: "Back to top ↑" },
};

const homeIntroFirst = [
  [part("Technical Project Manager", true), part(" at "), part("Baynor AI", true)],
  [part("Based in "), part("Qatar", true), part(".")],
];
const homeIntroSecond = [
  [part("I design and build "), part("digital products", true)],
  [part("that help people "), part("take the next step", true), part(".")],
];

export const home = {
  intro: {
    first: homeIntroFirst,
    compact: [
      [...homeIntroFirst[0], part(" "), ...homeIntroFirst[1]],
      [...homeIntroSecond[0], part(" "), ...homeIntroSecond[1]],
    ],
    second: homeIntroSecond,
  } satisfies Intro,
  /** Projects shown on the home page, in order. */
  featured: ["plumbline", "pucket", "millo", "nigerian-made", "movango", "vora-studio"],
  heading: "About me",
  summary: [part("I’m a "), part("technical project and product manager", true), part(" who turns ideas into websites and digital products. I use research to understand what people need, design interfaces that make the next step clear, and lead teams to build and launch them.")],
  cta: { label: "Read Bio →", href: "/about" },
};

const aboutLocation = [
  [part("Born in the green lands of "), part("Nigeria", true)],
  [part("Working globally from "), part("Qatar", true), part(".")],
];

export const about = {
  intro: {
    first: aboutLocation,
    compact: [...aboutLocation, ...objective],
    second: objective,
  } satisfies Intro,
  portrait: { src: "/media/abdulmajid-about.webp", width: 1200, height: 1200, alt: "Abdulmajid Abdurrahim in a black suit beside stone arches in Doha" } satisfies Media,
  wide: { src: "/media/doha-skyline.webp", width: 1350, height: 900, alt: "Doha’s West Bay skyline with a dhow on the water" } satisfies Media,
  bioHeading: "Bio",
  bioName: "Abdulmajid Abdurrahim",
  bio: [
    "I’m Abdulmajid Abdurrahim, a technical project and product manager with a background in product design, software engineering and IT. I work across user research, product design, and software development, from understanding what people need to building the interfaces and applications they use. I also manage projects through delivery, helping teams define scope, set priorities, and make technical decisions that serve both users and the business. My experience spans creative studios, technology products, energy, and operations.",
  ],
  cv: { label: "View my LinkedIn", href: "https://www.linkedin.com/in/abdulmajid-abdurrahim/" },
  experienceHeading: "Experience",
  experience: [
    { role: "Technical Project Manager at Baynor AI", period: "2026–Present" },
    { role: "Senior Product Engineer at Sendeva", period: "2026–Present" },
    { role: "Senior Software Engineer at Amikoba", period: "2024–2026" },
    { role: "IT & Security Ops Manager at Greenenergy", period: "2021–2024" },
    { role: "Freelance PM & Product Designer", period: "2021–Present" },
  ],
  services: { label: "Services", values: ["Project Delivery", "Product Strategy", "Product Design", "Development", "AI Delivery"] },
  industries: { label: "Industries", values: ["Design", "Technology", "Energy", "E-Commerce", "Manufacturing"] },
  brands: ["FIGMA", "GITHUB", "REACT", "PYTHON", "NEXT.JS"],
  cta: { label: "View works →", href: "/work" },
};

export const work = {
  title: ["Selected", "Work"],
  summary: "A curated collection of projects built around strong ideas and distinctive design.",
  emphasis: [part("A "), part("curated", true), part(" collection of projects built around "), part("strong", true), part(" ideas and "), part("distinctive", true), part(" design.")],
};

export const profile = {
  services: { label: "Services", values: ["Project Delivery", "Product Strategy", "UX/UI Design", "Development", "Branding"] },
  industries: { label: "Industries", values: ["Design", "Technology", "Energy", "E-Commerce", "Manufacturing"] },
  brands: ["FIGMA", "GITHUB", "REACT", "PYTHON", "NEXT.JS", "NODE", "ANGULAR"],
};

export const projectLabels = {
  overview: "Overview",
  client: "Client",
  services: "Services",
  year: "Year",
  more: "More Projects",
};
