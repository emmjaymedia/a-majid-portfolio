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
  gallery: Media[];
  related: string[];
};

export const projects: Project[] = [
  {
    "slug": "syndicate",
    "title": "Syndicate",
    "tags": [
      "Branding",
      "Design"
    ],
    "client": "Syndicate",
    "year": "2026",
    "description": [
      "Tasked with revamping the branding and corporate website for Syndicate, a forward-thinking creative agency, our team delved deep into their ethos, distilling their essence into a kaleidoscope of colors, shapes, and narratives.",
      "Seamlessly blending innovative design with user-centric functionality, we transformed their online presence into an immersive journey, reflecting their diverse talents and imaginative approach. From the fluidity of the logo to the intricacies of the interface, every element was meticulously crafted, resulting in a captivating showcase of Syndicate creativity and our studio’s design finesse."
    ],
    "cover": {
      "src": "/media/syndicate-cover.jpg",
      "width": 1920,
      "height": 1080,
      "alt": "Model in a navy gradient shirt"
    },
    "thumbnail": {
      "src": "/media/syndicate-thumbnail.jpg",
      "width": 1088,
      "height": 1088,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/syndicate-1.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Model in a purple gradient shirt"
      },
      {
        "src": "/media/syndicate-2.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Model in a green gradient shirt"
      },
      {
        "src": "/media/syndicate-3.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Model in a purple shirt against a dark backdrop"
      },
      {
        "src": "/media/syndicate-4.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Model in a blue-and-white gradient shirt"
      }
    ],
    "related": [
      "beyond-the-screen",
      "machine-s-children"
    ]
  },
  {
    "slug": "beyond-the-screen",
    "title": "Beyond the Screen",
    "tags": [
      "Design",
      "Development"
    ],
    "client": "Beyond the Screen",
    "year": "2026",
    "description": [
      "Tasked with revamping the branding and corporate website for Beyond the Screen, a forward-thinking creative agency, our team delved deep into their ethos, distilling their essence into a kaleidoscope of colors, shapes, and narratives.",
      "Seamlessly blending innovative design with user-centric functionality, we transformed their online presence into an immersive journey, reflecting their diverse talents and imaginative approach. From the fluidity of the logo to the intricacies of the interface, every element was meticulously crafted, resulting in a captivating showcase of Beyond the Screen creativity and our studio’s design finesse."
    ],
    "cover": {
      "src": "/media/beyond-the-screen-cover.jpg",
      "width": 1920,
      "height": 1080,
      "alt": "Blue and pink petals against a lilac backdrop"
    },
    "thumbnail": {
      "src": "/media/beyond-the-screen-ipad-pro.webp",
      "width": 2048,
      "height": 1536,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/beyond-the-screen-1.jpg",
        "width": 1980,
        "height": 1080,
        "alt": "Open iridescent flower facing forward"
      },
      {
        "src": "/media/beyond-the-screen-2.jpg",
        "width": 1980,
        "height": 1080,
        "alt": "Close side view of translucent blue petals"
      },
      {
        "src": "/media/beyond-the-screen-3.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Iridescent flower seen from below"
      },
      {
        "src": "/media/beyond-the-screen-cover.jpg",
        "width": 1920,
        "height": 1080,
        "alt": ""
      }
    ],
    "related": [
      "syndicate",
      "machine-s-children"
    ]
  },
  {
    "slug": "machine-s-children",
    "title": "Machine’s Children",
    "tags": [
      "Branding",
      "Design"
    ],
    "client": "Machine’s Children",
    "year": "2026",
    "description": [
      "Tasked with revamping the branding and corporate website for Machine’s Children, a forward-thinking creative agency, our team delved deep into their ethos, distilling their essence into a kaleidoscope of colors, shapes, and narratives.",
      "Seamlessly blending innovative design with user-centric functionality, we transformed their online presence into an immersive journey, reflecting their diverse talents and imaginative approach. From the fluidity of the logo to the intricacies of the interface, every element was meticulously crafted, resulting in a captivating showcase of Machine’s Children creativity and our studio’s design finesse."
    ],
    "cover": {
      "src": "/media/machine-s-children-cover.jpg",
      "width": 1920,
      "height": 1080,
      "alt": "A helmeted rider facing forward on a dirt bike at sunset"
    },
    "thumbnail": {
      "src": "/media/machine-s-children-thumbnail.jpg",
      "width": 1120,
      "height": 1120,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/machine-s-children-1.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A rider astride a dirt bike on a desert track"
      },
      {
        "src": "/media/machine-s-children-2.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Parked dirt bike at sunset"
      },
      {
        "src": "/media/machine-s-children-3.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A side view of a helmeted rider and dirt bike"
      },
      {
        "src": "/media/machine-s-children-cover.jpg",
        "width": 1920,
        "height": 1080,
        "alt": ""
      }
    ],
    "related": [
      "syndicate",
      "beyond-the-screen"
    ]
  },
  {
    "slug": "medium-scene",
    "title": "Medium Scene",
    "tags": [
      "Branding",
      "Design"
    ],
    "client": "Medium Scene",
    "year": "2026",
    "description": [
      "Tasked with revamping the branding and corporate website for Medium Scene, a forward-thinking creative agency, our team delved deep into their ethos, distilling their essence into a kaleidoscope of colors, shapes, and narratives.",
      "Seamlessly blending innovative design with user-centric functionality, we transformed their online presence into an immersive journey, reflecting their diverse talents and imaginative approach. From the fluidity of the logo to the intricacies of the interface, every element was meticulously crafted, resulting in a captivating showcase of Medium Scene creativity and our studio’s design finesse."
    ],
    "cover": {
      "src": "/media/medium-scene-cover.jpg",
      "width": 1920,
      "height": 1200,
      "alt": "A color-block jacket surrounded by flowers, seen from behind"
    },
    "thumbnail": {
      "src": "/media/medium-scene-thumbnail.jpg",
      "width": 1120,
      "height": 1120,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/medium-scene-1.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A model in profile beside yellow flowers"
      },
      {
        "src": "/media/medium-scene-2.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A front-facing model holding colorful flowers"
      },
      {
        "src": "/media/medium-scene-cover.jpg",
        "width": 1920,
        "height": 1200,
        "alt": ""
      }
    ],
    "related": [
      "syndicate",
      "beyond-the-screen"
    ]
  },
  {
    "slug": "kaleidoscope",
    "title": "Kaleidoscope",
    "tags": [
      "Design",
      "Development"
    ],
    "client": "Kaleidoscope",
    "year": "2025",
    "description": [
      "Tasked with revamping the branding and corporate website for Kaleidoscope, a forward-thinking creative agency, our team delved deep into their ethos, distilling their essence into a kaleidoscope of colors, shapes, and narratives.",
      "Seamlessly blending innovative design with user-centric functionality, we transformed their online presence into an immersive journey, reflecting their diverse talents and imaginative approach. From the fluidity of the logo to the intricacies of the interface, every element was meticulously crafted, resulting in a captivating showcase of Kaleidoscope creativity and our studio’s design finesse."
    ],
    "cover": {
      "src": "/media/kaleidoscope-cover.jpg",
      "width": 1920,
      "height": 1080,
      "alt": "A person in red amid flowing red fabric"
    },
    "thumbnail": {
      "src": "/media/kaleidoscope-thumbnail.jpg",
      "width": 1920,
      "height": 953,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/kaleidoscope-1.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Side view of a person standing between walls of red fabric"
      },
      {
        "src": "/media/kaleidoscope-2.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A person walking away through red fabric"
      },
      {
        "src": "/media/kaleidoscope-cover.jpg",
        "width": 1920,
        "height": 1080,
        "alt": ""
      }
    ],
    "related": [
      "syndicate",
      "beyond-the-screen"
    ]
  },
  {
    "slug": "camera-rx",
    "title": "Camera RX",
    "tags": [
      "Branding",
      "Development"
    ],
    "client": "Resonance",
    "year": "2025",
    "description": [
      "Tasked with revamping the branding and corporate website for Camera RX, a forward-thinking creative agency, our team delved deep into their ethos, distilling their essence into a kaleidoscope of colors, shapes, and narratives.",
      "Seamlessly blending innovative design with user-centric functionality, we transformed their online presence into an immersive journey, reflecting their diverse talents and imaginative approach. From the fluidity of the logo to the intricacies of the interface, every element was meticulously crafted, resulting in a captivating showcase of Camera RX creativity and our studio’s design finesse."
    ],
    "cover": {
      "src": "/media/camera-rx-cover.jpg",
      "width": 1920,
      "height": 1080,
      "alt": "A camera on a dark stone plinth"
    },
    "thumbnail": {
      "src": "/media/camera-rx-thumbnail.jpg",
      "width": 1120,
      "height": 1120,
      "alt": ""
    },
    "gallery": [
      {
        "src": "/media/camera-rx-1.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A black visor on a textured plinth"
      },
      {
        "src": "/media/camera-rx-2.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "Sunglasses on a textured plinth"
      },
      {
        "src": "/media/camera-rx-3.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A pair of speakers in directional light"
      },
      {
        "src": "/media/camera-rx-4.jpg",
        "width": 1920,
        "height": 1080,
        "alt": "A laptop on a black plinth"
      }
    ],
    "related": [
      "syndicate",
      "beyond-the-screen"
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
