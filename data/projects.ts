import type { CaseStudy } from "./case-study";
import { plumblineCaseStudy, plumblineCover, plumblineThumbnail } from "./case-studies/plumbline";
import { pucketCaseStudy, pucketCover, pucketThumbnail } from "./case-studies/pucket";

export type Media = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  client: string;
  services?: string[];
  onlineUrl?: string;
  year: string;
  description: string[];
  cover: Media;
  thumbnail: Media;
  thumbnailBackground?: string;
  gallery: Media[];
  galleryPairCount?: 0;
  related: string[];
  /** A long-form, chaptered case study. Projects without one use the standard layout. */
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "plumbline",
    title: "Plumbline",
    tags: ["Product Design", "AI · SaaS"],
    client: "Personal project",
    services: ["Product strategy", "UI/UX design", "Brand identity", "Motion"],
    year: "2026",
    description: [
      "Plumbline is an AI project dashboard concept. It forecasts which projects will run late, explains why, and drafts a recovery plan that a person approves.",
    ],
    cover: plumblineCover,
    thumbnail: plumblineThumbnail,
    gallery: [],
    related: ["pucket", "coinn"],
    caseStudy: plumblineCaseStudy,
  },
  {
    slug: "pucket",
    title: "Pucket",
    tags: ["Product Design", "Fintech"],
    client: "Personal project",
    services: ["Product strategy", "UI/UX design", "Brand identity"],
    year: "2026",
    description: [
      "Pucket is a US money app for freelancers. One link gets them paid by any client, every fee shows before the money lands, and a share of each payment moves to a Tax pot.",
    ],
    cover: pucketCover,
    thumbnail: pucketThumbnail,
    gallery: [],
    related: ["plumbline", "coinn"],
    caseStudy: pucketCaseStudy,
  },
  {
    "slug": "vora-studio",
    "title": "VORA Studio",
    "tags": [
      "Design",
      "Development"
    ],
    "client": "Astro Template",
    "services": ["Studios"],
    "onlineUrl": "https://vora-studio-sable.vercel.app/",
    "year": "2026",
    "description": [
      "I designed and built a website for VORA Studio, an independent creative studio working across digital experiences, brand systems, creative strategy, and motion. The goal was to give the studio a distinct online identity and make it easy for prospective clients to understand its services, explore its work, and get in touch.",
      "I paired oversized typography with warm metallic imagery to give the homepage a strong visual identity. The project pages give the work room to speak, while the journal offers a look at the thinking behind it. Together, they show how VORA Studio approaches a project from strategy through design and development."
    ],
    "cover": {
      "src": "/media/vora-studio-work.webp",
      "width": 2048,
      "height": 1536,
      "alt": "A digital studio website presented in an iPad mockup, featuring VORA Studio’s warm metallic imagery and oversized typography."
    },
    "thumbnail": {
      "src": "/media/vora-studio-work.webp",
      "width": 2048,
      "height": 1536,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/vora-journal-identity.webp",
        "width": 1432,
        "height": 1520,
        "alt": "VORA Studio journal card titled Building identity beyond the logo"
      },
      {
        "src": "/media/vora-journal-studio.webp",
        "width": 1436,
        "height": 1534,
        "alt": "VORA Studio journal card titled Small teams, clearer decisions"
      },
      {
        "src": "/media/vora-testimonials.webp",
        "width": 2048,
        "height": 1092,
        "alt": "VORA Studio’s sample testimonials section, labeled as fictional and illustrative"
      }
    ],
    "related": [
      "millo",
      "nigerian-made"
    ]
  },
  {
    "slug": "millo",
    "title": "Millo",
    "tags": [
      "Brand Design"
    ],
    "client": "Indices Studios",
    "services": ["Brand Design"],
    "onlineUrl": "https://www.behance.net/gallery/251976461/Millo-Travel-and-Tours-Agency",
    "year": "2026",
    "description": [
      "Millo Travels and Tour Agency was created as a modern travel brand designed to make exploration feel seamless, exciting, and deeply personal. It positions itself as a trusted travel partner, helping people experience the world through adventure, relaxation, and cultural discovery.",
      "The goal was to build a brand identity that captures the emotion of travel while communicating professionalism, trust, and accessibility. From the beginning, the intention was to create a brand that inspires movement, curiosity, and unforgettable experiences."
    ],
    "cover": {
      "src": "/media/millo-case-hero.webp",
      "width": 2048,
      "height": 1062,
      "alt": "Millo wordmark over a traveler overlooking a bay"
    },
    "thumbnail": {
      "src": "/media/millo-brand-design.webp",
      "width": 2048,
      "height": 1536,
      "alt": ""
    },
    "thumbnailBackground": "#e3e3e1",
    "gallery": [
      {
        "src": "/media/millo-case-billboard.webp",
        "width": 2048,
        "height": 1065,
        "alt": "Millo’s From Dreams to Destinations billboard"
      },
      {
        "src": "/media/millo-case-stationery.webp",
        "width": 2048,
        "height": 1110,
        "alt": "Millo branded folder with orange and yellow graphics"
      },
      {
        "src": "/media/millo-case-apparel.webp",
        "width": 2048,
        "height": 1110,
        "alt": "Millo branded T-shirt and bucket hats"
      }
    ],
    "related": [
      "nigerian-made",
      "movango"
    ]
  },
  {
    "slug": "nigerian-made",
    "title": "Nigerian Made",
    "tags": [
      "Brand Design"
    ],
    "client": "Nigerian Made",
    "onlineUrl": "https://www.behance.net/gallery/248192995/Nigerian-Made",
    "year": "2026",
    "description": [
      "The Nigerian Made logo was designed as a symbol of pride, authenticity, and trust, combining national identity with marketplace credibility. The waving flag represents Nigeria, cultural ownership, and the brand’s commitment to promoting Nigerian creativity, craftsmanship, and entrepreneurship. The badge element conveys verification and reliability, giving the logo the feel of a seal of approval that reassures buyers that the products on the platform are genuine Nigerian-made commodities.",
      "The bold geometric “N” represents Nigerian Made and gives the identity a strong, modern, and memorable character, while the check mark symbolizes authenticity, approval, and trust. Together, these elements create a unified symbol of verified Nigerian excellence, positioning Nigerian Made as a platform where local products are recognised, celebrated, trusted, and made accessible to a wider market."
    ],
    "cover": {
      "src": "/media/nigerian-made-case-hero.webp",
      "width": 2048,
      "height": 1107,
      "alt": "Nigerian Made logo on a green patterned background"
    },
    "thumbnail": {
      "src": "/media/nigerian-made-work.webp",
      "width": 2048,
      "height": 1102,
      "alt": ""
    },
    "galleryPairCount": 0,
    "gallery": [
      {
        "src": "/media/nigerian-made-case-craft.webp",
        "width": 2048,
        "height": 1006,
        "alt": "Nigerian Made signage alongside an artisan working at a sewing machine"
      },
      {
        "src": "/media/nigerian-made-case-posters.webp",
        "width": 2048,
        "height": 1154,
        "alt": "Three Nigerian Made posters displayed outdoors"
      },
      {
        "src": "/media/nigerian-made-case-mobile.webp",
        "width": 2048,
        "height": 1107,
        "alt": "Mobile campaign artwork promoting Nigerian products and craftsmanship"
      },
      {
        "src": "/media/nigerian-made-case-exhibition.webp",
        "width": 2048,
        "height": 1107,
        "alt": "Nigerian Made exhibition stand and banners"
      }
    ],
    "related": [
      "movango",
      "coinn"
    ]
  },
  {
    "slug": "movango",
    "title": "Movango",
    "tags": [
      "Product Design"
    ],
    "client": "Movango",
    "year": "2025",
    "description": [
      "A three-sided logistics platform connecting customers, drivers, and vehicle owners in one delivery experience."
    ],
    "cover": {
      "src": "/media/movango-work.webp",
      "width": 2048,
      "height": 1322,
      "alt": "A three-sided logistics platform connecting customers, drivers, and vehicle owners in one delivery experience."
    },
    "thumbnail": {
      "src": "/media/movango-product-design.webp",
      "width": 2048,
      "height": 1790,
      "alt": ""
    },
    "gallery": [],
    "related": [
      "coinn",
      "kuwo"
    ],
    "thumbnailBackground": "#ff5d26"
  },
  {
    "slug": "coinn",
    "title": "Coinn",
    "tags": [
      "Branding"
    ],
    "client": "Coinn",
    "year": "",
    "description": [
      "A brand identity featuring a stacked-coin symbol and a white wordmark on a deep blue and purple background."
    ],
    "cover": {
      "src": "/media/coinn-work.webp",
      "width": 1638,
      "height": 2048,
      "alt": "A brand identity featuring a stacked-coin symbol and a white wordmark on a deep blue and purple background."
    },
    "thumbnail": {
      "src": "/media/coinn-work.webp",
      "width": 1638,
      "height": 2048,
      "alt": ""
    },
    "gallery": [],
    "related": [
      "kuwo",
      "vora-studio"
    ]
  },
  {
    "slug": "kuwo",
    "title": "Kuwo",
    "tags": [
      "Branding",
      "Design"
    ],
    "client": "Kuwo",
    "year": "",
    "description": [
      "A green and white visual identity shown across two mobile splash screens."
    ],
    "cover": {
      "src": "/media/kuwo-work.webp",
      "width": 2048,
      "height": 1467,
      "alt": "A green and white visual identity shown across two mobile splash screens."
    },
    "thumbnail": {
      "src": "/media/kuwo-work.webp",
      "width": 2048,
      "height": 1467,
      "alt": ""
    },
    "gallery": [],
    "related": [
      "vora-studio",
      "millo"
    ]
  }
];
