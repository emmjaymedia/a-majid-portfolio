import type { CaseStudy, Film, Visual } from "../case-study";
import type { Media } from "../projects";

const dir = "/media/plumbline";
const image = (name: string, width: number, height: number, alt: string): Media => ({ src: `${dir}/${name}.webp`, width, height, alt });
const film = (name: string, width: number, height: number, alt: string): Film & { kind: "video" } => ({
  kind: "video",
  src: `${dir}/${name}.mp4`,
  poster: `${dir}/${name}.jpg`,
  width,
  height,
  alt,
});
const visual = (item: Visual) => ({ type: "visual" as const, visual: item });
const row = (...visuals: Visual[]) => ({ type: "row" as const, visuals });

export const plumblineCover = image("hero-cover", 1600, 900, "Plumbline’s opening key visual with the project dashboard");
export const plumblineThumbnail = image("thumbnail", 880, 880, "");

export const plumblineCaseStudy: CaseStudy = {
  accent: "#1d4ed8",
  logo: { src: `${dir}/plumbline-logo.svg`, width: 1087, height: 232, alt: "Plumbline" },
  tagline: ["Every date,", "one line."],
  lede: "An AI project dashboard that shows which projects will run late, why, and what to do about it today.",
  film: film("plumbline-hero-film", 1600, 900, "Plumbline opening film: due dates slide onto one mint line, the AI explains three causes of a delay, and approving the recovery plan takes a project from 14 days late to 3"),
  statement: "The board looks fine. The project is 14 days late.",
  overview: [
    "Project boards record what has already happened. A date slips quietly, inside one pending approval and one overbooked person. Plumbline reads the team’s tasks and workloads, forecasts each finish date and drafts a recovery plan. A person approves every change.",
    "This is a self-initiated concept. I took it from research and a PRD to a brand, a full set of dashboard screens and motion. The AI is simulated, and every project, person and figure in the product is sample data.",
  ],
  meta: [
    { label: "Industry", value: "SaaS · AI" },
    { label: "Year", value: "2026" },
    { label: "Role", value: "Product Manager and Design Engineer" },
    { label: "Platform", value: "Desktop, tablet and phone" },
    { label: "Made for", value: "Project leads in teams of 10 to 50" },
  ],
  services: ["Product strategy", "Desk research", "UI/UX design", "Data visualisation", "Brand identity", "Motion"],
  chapters: [
    {
      id: "problem",
      label: "Problem & research",
      tags: ["Problem framing", "Desk research", "Tool comparison", "Design decisions"],
      note: { kind: "stat", value: "41%", text: "of people who use AI worry that its output is wrong or can’t be trusted. So every forecast shows how sure it is, and why." },
      blocks: [
        {
          type: "panel",
          label: "The challenge",
          title: "18 of 40 tasks done, and no sign that the date has already slipped.",
          body: [
            "The signs were there, in three different places: a contract, a calendar and a task list. Nobody reads all three at once, so the delay shows up when it is too late to fix.",
            "Teams already use AI in project work, but trust hasn’t caught up. The question became: what would make a project lead act on an AI warning?",
          ],
        },
        visual(image("problem", 2000, 1443, "The problem: the board says Mobile checkout is moving along, while the project is really 14 days late")),
        visual(image("problem-chart", 2000, 971, "The signs were there, in three places: a contract adds 6 days, an overbooked calendar adds 5 and new tasks add 3")),
        visual(image("research", 2000, 1900, "Research: published surveys show teams already use AI in project work, but trust in its output hasn’t caught up")),
        visual(image("decisions", 2000, 1429, "What the research changed in the design: show how sure the AI is, wait for approval, and show lateness as distance from one line, with sources")),
        visual(image("gap", 2000, 1443, "The gap: what the AI in Asana, ClickUp, monday and Motion does and leaves out, compared with Plumbline")),
      ],
    },
    {
      id: "product",
      label: "Product",
      tags: ["Forecast", "Ask Plumbline", "Recovery plan", "AI limits", "Reports", "Responsive design"],
      note: { kind: "stat", value: "4 of 5", text: "Target, not a result: project leads who can name the most at-risk project within 10 seconds." },
      blocks: [
        { type: "heading", label: "The idea", title: "Projects drift. Hang one line." },
        visual(film("plumbline-line-film", 1600, 900, "The line in action: plumb weights swing out of step, settle on one mint line, and become the due-date line of the Plumbline dashboard")),
        visual(image("idea", 2000, 2343, "Every due date on one line: right of the line is late, left is early, and the band is the range the AI expects")),
        { type: "heading", label: "Product design", title: "From a warning to one approval." },
        visual(image("laptop", 2000, 2143, "The Plumbline Reports screen on a laptop")),
        visual(image("warning", 2000, 1486, "Step 1, Warning: the Today screen puts three drifting projects first")),
        visual(image("reason", 2000, 2171, "Step 2, Reason: Ask Plumbline explains a 14 day delay as three causes of 6, 5 and 3 days, each with its source")),
        visual(image("choice", 2000, 2043, "Step 3, Choice: the Recovery plan has three steps that can be switched off, and nothing changes until it is approved")),
        visual(image("result", 2000, 1714, "Step 4, Result: Mobile checkout moves from 14 days late to 3, using sample data")),
        { type: "heading", label: "Designing the AI", title: "It explains itself, then it waits." },
        visual(image("ai", 2000, 1800, "How the AI works: it reads, forecasts, explains and suggests, then a person decides. In this concept it runs on sample data")),
        visual(image("limits", 2000, 1771, "Limits: what the AI does by itself, what it can only suggest, and what it never does")),
        visual(image("reports", 2000, 2400, "Reports: every chart answers one question, from progress against plan to workload. All figures are sample data")),
        visual(image("reports-2", 2000, 1543, "Reports: when work gets done, and how often the AI’s own forecasts were right. All figures are sample data")),
        visual(image("screens", 2000, 2257, "An overview of the Plumbline screens: projects, project detail, files, workload, settings, search and the weekly update")),
        visual(image("devices", 2000, 1889, "The same due-date line on a tablet and two phones")),
        visual(image("targets", 2000, 1800, "No results yet, and how I’d measure it: four targets for a prototype test with five people")),
      ],
    },
    {
      id: "brand",
      label: "System & brand",
      tags: ["Logo design", "Colour", "Typography", "Icons & components", "Motion", "Brand applications"],
      note: { kind: "text", text: "A plumb line shows what is truly straight. Its weight became the mint corner of the logo, and its string became the due-date line in the product." },
      blocks: [
        { type: "heading", label: "Brand identity", title: "Three bars, settled on one edge." },
        visual(film("plumbline-brand-film", 1600, 900, "Plumbline brand and interface film: the logo, colour, type, icons, components and dashboard in motion")),
        visual(image("mark", 1920, 704, "How the mark is made: tasks start out of line, settle on one edge, and the edge becomes a P")),
        row(
          image("grid", 1376, 960, "Logo construction on a grid of 13 by 17 units"),
          image("app-icon", 1044, 864, "The Plumbline app icon"),
        ),
        visual(image("colour", 2000, 1657, "Colour: royal blue, navy, mint and pale grey, with mint kept for the due line and the AI")),
        visual(image("type", 2000, 2314, "Typography, icons and components: Urbanist Bold for headlines and Hanken Grotesk for text")),
        row(
          image("stationery", 1088, 783, "Plumbline notebook and letterhead"),
          image("folder", 768, 960, "Plumbline folder with a letterhead and business card"),
        ),
      ],
    },
  ],
  launch: {
    heading: { label: "Launch", title: "The line, out in the world." },
    blocks: [
      visual(image("billboard", 1680, 1080, "See the true line of every project. Plumbline billboard mockup on a street")),
      row(
        film("plumbline-reel", 720, 1280, "Plumbline Instagram Reel: from a warning to an approved recovery plan"),
        image("social", 2000, 2457, "Plumbline social posts, with one mint line carried from post to post"),
      ),
      visual(image("phones", 2000, 1123, "The Plumbline lock screen alert and Today screen on two phones, over the brand pattern")),
    ],
  },
  learnings: {
    heading: "What I’d do next",
    items: [
      { title: "Test with five leads", text: "Everything here comes from desk research. The first step is to watch five project leads use the prototype." },
      { title: "Design for doubt", text: "The product still needs a state for a very uncertain forecast, and one for data that is out of date." },
      { title: "Let people disagree", text: "A project lead should be able to mark a forecast as wrong and say why." },
    ],
  },
};
