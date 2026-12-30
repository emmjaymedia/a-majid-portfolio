import type { CaseStudy, Film, Visual } from "../case-study";
import type { Media } from "../projects";

const dir = "/media/pucket";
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

export const pucketCover = image("hero-cover", 1400, 788, "Pucket’s Get paid. Keep more. key visual with the Home and Payment received screens on green");
export const pucketThumbnail = image("thumbnail", 880, 880, "");

export const pucketCaseStudy: CaseStudy = {
  accent: "#00803a",
  logo: { src: `${dir}/pucket-logo.svg`, width: 841, height: 290, alt: "Pucket" },
  tagline: ["Get paid.", "Keep more."],
  lede: "A US money app for freelancers. One link gets them paid by any client, every fee shows before the money lands, and tax is set aside before they spend.",
  film: film("pucket-hero-film", 1400, 788, "Pucket hero film: freelancers getting paid by any client, in USD or USDC, with tax set aside, ending on the Pucket Home and Payment received screens"),
  statement: "An invoice tells a client what to pay. Pucket tells the freelancer what they keep.",
  overview: [
    "I set out to help US freelancers get paid by any client and always know what’s theirs to spend. Over eight weeks I took Pucket from research and a rewritten PRD to a design system, 150+ screens and a clickable prototype.",
    "The North Star is simple: a new user is paid by a client within 14 days. Every decision, from the payment link to the Tax pot, was made to move that number.",
  ],
  meta: [
    { label: "Industry", value: "Fintech" },
    { label: "Year", value: "2026 · 8 weeks" },
    { label: "Role", value: "PM + Product design" },
    { label: "Platform", value: "iOS · iPhone" },
    { label: "Market", value: "United States" },
  ],
  services: ["Product strategy", "UX research", "UI/UX design", "Design system", "Brand identity", "Prototype & motion"],
  chapters: [
    {
      id: "problem",
      label: "Problem & research",
      tags: ["Problem framing", "Market research", "Persona", "Journey map", "Key decisions"],
      note: {
        kind: "quote",
        text: "“When a client owes me money, I want to get paid quickly with no surprise fees, so I can spend and save with confidence.”",
        name: "Jordan Miles",
        role: "Draft persona · Freelance designer",
        avatar: image("jordan", 160, 160, ""),
      },
      blocks: [
        {
          type: "panel",
          label: "The challenge",
          title: "A $1,200 invoice leaves the freelancer with $873.67, and nothing tells them until the money lands.",
          body: [
            "Clients pay late, card fees show up after the payment, and tax is an afterthought. US freelancers juggle several clients on uneven schedules, and no app sets money aside for them.",
            "In published surveys, 40% of freelancers call late or irregular pay a problem, and only 26% of self-employed people feel fully confident about tax.",
          ],
        },
        visual(image("problem", 1400, 860, "The problem: a $1,200.00 client payment splits into $873.67 to spend, $291.23 tax at 25% and a $35.10 card fee")),
        visual(image("solution", 1400, 1290, "The solution: the Payment received screen shows the fee, the tax set aside and what lands in Cash the moment a client pays")),
        visual(image("research", 1400, 900, "Research and persona: Jordan Miles, a freelance product designer in Austin, with three survey findings and the design decision each one led to")),
        visual(image("journey", 1400, 1036, "User journey map from finishing the work to doing the taxes, with Jordan’s emotion curve and where Pucket steps in")),
        visual(image("decisions", 1400, 959, "Key decisions: direct deposit held back from v1, freelancers first, fees shown first, USDC only and Face ID to pay")),
      ],
    },
    {
      id: "product",
      label: "Product",
      tags: ["Information architecture", "Onboarding", "Get paid", "USDC", "Cards", "Usability testing"],
      note: { kind: "stat", value: "40%", text: "North Star: new users who are paid by a client within 14 days, the target after six months." },
      blocks: [
        { type: "heading", label: "Product design", title: "From first swipe to first payment link." },
        visual(image("onboarding", 1400, 1019, "Onboarding spotlight: welcome story, phone number, identity check and You’re verified, aiming for a first link in under 10 minutes")),
        visual(image("home-in-hand", 1400, 880, "Your money, at a glance: the Pucket Home screen on an iPhone held in hand")),
        visual(image("home", 1400, 1064, "Home spotlight: cash you can spend leads, Get paid is the only filled green button, and USDC and the Tax pot stay apart")),
        visual(image("get-paid", 1400, 1064, "Get paid spotlight: Jordan sends a link in chat, the client pays in a browser with no account, and Jordan sees every cent")),
        visual(image("billboard-bridge", 1400, 840, "Send one link. Get paid. billboard on a steel footbridge")),
        visual(image("usdc", 1400, 984, "USDC spotlight: 500.00 USDC converts to $496.25 in Cash with the fee and a locked rate on one screen")),
        visual(image("card-control", 1400, 984, "Cards spotlight: freeze in one tap, spending limits, and the physical and virtual Pucket cards")),
        visual(image("ia", 1400, 959, "Information architecture: four tabs, with every daily money job starting from Home")),
        visual(film("pucket-screens", 1400, 788, "Scrolling overview of 36 Pucket screens, from sign-up to payday, including error states and dark mode")),
        visual(image("heatmap", 1400, 1120, "Predicted heat map for Home, Get paid amount and Convert review, written down before the usability test")),
        visual(image("metrics", 1400, 991, "Success metrics: the 40% North Star and five funnel targets, from sign-up to verified to active after 30 days")),
      ],
    },
    {
      id: "brand",
      label: "System & brand",
      tags: ["Design system", "Motion", "Typography", "Colour", "Logo design", "Brand applications"],
      note: { kind: "text", text: "The logo is a coin, a pocket and a card. Those three shapes became the icon, the splash screen, the brand film and the pattern." },
      blocks: [
        { type: "heading", label: "Design system", title: "One set of parts, so every screen works the same way." },
        visual(image("design-system", 1400, 1056, "Design system: buttons, quick actions and tabs, controls, choices, activity rows, notifications, spacing and dark mode")),
        visual(image("splash", 1288, 696, "Opening the app storyboard: a coin drops, the pocket pops up, the card falls in and the name appears, in 3.8 seconds")),
        visual(image("typography", 1400, 740, "Typography: Geist for the interface, the numbers and the wordmark, with the type scale")),
        visual(image("colour", 1400, 900, "Colour: Pucket green, ink and canvas, with light and dark tokens and their contrast ratios")),
        { type: "heading", label: "Brand identity", title: "A coin, a pocket and a card." },
        visual(image("logo-construction", 1400, 760, "Logo construction: built on one unit, the card’s thickness, with clear space of two units")),
        visual(film("pucket-brand-film", 1288, 644, "Pucket brand film: the coin lands, the promise fills the screen green, $1,200.00 arrives with tax set aside, and the shapes repeat as a pattern")),
        row(
          image("app-icon", 695, 640, "Pucket splash screen on an iPhone slipping into a jeans pocket"),
          image("tote", 695, 640, "Green Pucket tote bag on a sunlit wall"),
        ),
        visual(image("storefront", 1400, 720, "Storefront hoarding: Get paid. Keep more. with Send one link, Client pays, See every fee and Save for tax")),
        row(
          image("cards", 695, 640, "The Pucket Card: physical in ink, virtual in green"),
          image("web-banner", 695, 640, "Web banner: the pucket.me landing page with the Home screen"),
        ),
      ],
    },
  ],
  launch: {
    heading: { label: "Launch", title: "Out in the world." },
    blocks: [
      visual(image("billboard-wall", 1400, 880, "Get paid. Keep more. painted across a building wall")),
      row(
        image("pocket", 695, 520, "Pucket Home screen on an iPhone sliding into a green work-jacket pocket"),
        image("card-linen", 695, 520, "Pucket debit card on linen"),
      ),
      row(
        image("paying", 695, 720, "Paying for lunch with the Pucket card while the phone shows it in Apple Wallet"),
        image("id-card", 695, 760, "Pucket team ID card on a green lanyard"),
      ),
      visual(image("website", 1288, 903, "pucket.me website: Get paid. Keep more., with Every fee, up front")),
      visual(image("instagram", 1417, 636, "Three Pucket Instagram posts: Get paid. Keep more., Send one link., and Know what’s yours to spend.")),
      row(
        image("social-profile", 695, 760, "Pucket social profile with the storefront banner"),
        image("hero-cover", 1400, 788, "Pucket’s Get paid. Keep more. key visual with the Home and Payment received screens"),
      ),
    ],
  },
  learnings: {
    heading: "What I learned",
    items: [
      { title: "Check the rules first", text: "US stablecoin rules changed my first idea. Next time I start there." },
      { title: "Finished, but held back", text: "Direct deposit was fully designed. I still left it out of v1 to keep the launch focused." },
      { title: "Words are design too", text: "One action had several names. Now each has a single word, used everywhere." },
    ],
  },
};
