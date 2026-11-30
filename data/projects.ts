export type Media = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  client: string;
  year: string;
  description: string[];
  cover: Media;
  thumbnail: Media;
  thumbnailBackground?: string;
  gallery: Media[];
  related: string[];
};

export const projects: Project[] = [
  {
    "slug": "vora-studio",
    "title": "VORA Studio",
    "tags": [
      "Design",
      "Development"
    ],
    "client": "VORA Studio",
    "year": "2026",
    "description": [
      "A digital studio website presented in an iPad mockup, featuring VORA Studio’s warm metallic imagery and oversized typography."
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
    "gallery": [],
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
    "client": "Millo",
    "year": "",
    "description": [
      "A travel website concept with a landscape-led landing page and a bold Millo wordmark."
    ],
    "cover": {
      "src": "/media/millo-work.webp",
      "width": 2048,
      "height": 1536,
      "alt": "A travel website concept with a landscape-led landing page and a bold Millo wordmark."
    },
    "thumbnail": {
      "src": "/media/millo-brand-design.webp",
      "width": 2048,
      "height": 1536,
      "alt": ""
    },
    "thumbnailBackground": "#e3e3e1",
    "gallery": [],
    "related": [
      "nigerian-made",
      "movango"
    ]
  },
  {
    "slug": "nigerian-made",
    "title": "Nigerian Made",
    "tags": [
      "Branding"
    ],
    "client": "Nigerian Made",
    "year": "",
    "description": [
      "An outdoor campaign promoting handmade bags on Nigerian Made, shown in a street-side billboard mockup."
    ],
    "cover": {
      "src": "/media/nigerian-made-work.webp",
      "width": 2048,
      "height": 1102,
      "alt": "An outdoor campaign promoting handmade bags on Nigerian Made, shown in a street-side billboard mockup."
    },
    "thumbnail": {
      "src": "/media/nigerian-made-work.webp",
      "width": 2048,
      "height": 1102,
      "alt": ""
    },
    "gallery": [],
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

export const workDeck: Media[] = [
  {
    "src": "/media/work-deck-1.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-2.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-3.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-4.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-5.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-6.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-7.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-8.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-9.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  },
  {
    "src": "/media/work-deck-10.jpg",
    "width": 566,
    "height": 722,
    "alt": ""
  }
];
