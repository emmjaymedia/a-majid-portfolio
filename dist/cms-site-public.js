import {websiteContent, applyContent} from './site-content.js'

const earlierDefaults = {
  heroTitle: ['Different hats.\nOne product mindset.', 'Good ideas.\nBuilt to matter.', 'I design brands & digital products, and build web & mobile app experiences that bring them to life.', 'Product\nEngineer'],
  heroDescription: ['I connect product design, software engineering, IT, and project delivery to turn complex ideas into useful digital experiences.', 'I design and build digital products, connecting thoughtful user experiences with the engineering that brings them to life.', 'Over ten years across design and technology, connecting thoughtful UX with responsive web development and mobile app experiences.', 'Abdulmajid. A product design engineer based in Doha, Qatar. I research what users need, design and build digital products, and manage projects from concept to delivery.'],
  projectsHeading: ['Featured Projects*', 'Ideas, made real.'],
  aboutHeading: ['About me', 'One person.\nMany ways to build.'],
  aboutLead: ['I’m Abdulmajid Abdurrahim, a software engineer, product designer, and project professional based in Doha, Qatar. My work connects user needs, business goals, and technical delivery—from shaping user journeys and interfaces to building applications and coordinating the work that brings them to life. I work across React, Next.js, TypeScript, back-end integrations, and workplace IT, with experience spanning creative studios, technology products, energy, and operations.'],
  contactHeading: ['Have an idea?\nLet’s make it work.', 'Let’s build you\nsomething really cool'],
  navProjects: ['Projects'],
  navWork: ['Work'],
  resumeLabel: ['My Resume'],
  credit: ['Built with ☕, Figma & Codex'],
  pageTitle: ['A. Majid — Design, Engineering & Technology', 'A. Majid — Front-end Development & Product Design'],
}

try {
  const row = await websiteContent()
  const content = {...row.content}
  for (const [key, values] of Object.entries(earlierDefaults)) {
    if (values.includes(content[key])) delete content[key]
  }
  if (Array.isArray(content.socials)) {
    content.socials = content.socials.map(social => social.label === 'LinkedIn' && social.url?.includes('abdulmajid-abdurrahim-167397147')
      ? {...social, url: 'https://www.linkedin.com/in/abdulmajid-abdurrahim/'}
      : social)
  }
  applyContent(content)
  if ('heroTitle' in content || 'heroDescription' in content) {
    window.dispatchEvent(new Event('portfoliocontentupdated'))
  }
} catch (error) {
  console.error('Using built-in website content:', error.message)
}
