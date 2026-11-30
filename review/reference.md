# Abdulmajid Portfolio — design reference audit

Historical comparison against the [Paul Michel Framer design reference](https://p-michel.framer.website/). The source attribution is retained; the portfolio owner is Abdulmajid Abdurrahim. Measurements below describe the initial rebuild, before the subsequent content and footer refinements.

## Pages and sections

| Route | Sections in order |
| --- | --- |
| Home | Header, wordmark and introduction, four featured projects, about/services/industries and brand ring, footer |
| Work | Header, Selected Work title and ten-image wheel, six projects, footer |
| About | Header, wordmark and introduction, biography and portrait, wide image, experience/services/industries and brand ring, footer |
| Project detail | Header, project title, cover, overview/metadata/external link, paired gallery images, full-width gallery images, related projects, footer |

The project routes are Syndicate, Beyond the Screen, Machine’s Children, Medium Scene, Kaleidoscope and Camera RX. The header’s Let’s talk action opens an email composer. On smaller screens, the three stacked navigation labels form a single control for the keyboard-accessible menu.

## Design tokens

- At 1440 px the gutter is 72 px, the wordmark is 1296 × 220 px, the cards are 643 px square with 10 px gaps, and dark panels have 40 px padding. The source changes layouts at 1200 and 810 px. At 768 and 390 px, cards stack with 20 px page gutters.
- Inter Display 400 supplies body text, typically 21 px on desktop and 17 px below 1200. Tracking is −0.01 em. Desktop intros use 1.333 line height and body sections use 1.4. Inter Display 500 is used in cards, 24 px on desktop and 20 px at smaller widths, with 1.2 line height. Inter Display 600 is used for display headings at −0.06 em and 0.8735 line height. Heading sizes are fluid. IBM Plex Mono 500 is used at 14 px and 13 px for utility links and labels, with 0.025 em tracking. Fonts use local files and `next/font`.
- The palette uses white, near-black #111 and translucent whites and blacks. The source’s #888 utility text becomes #757575 on white and #a2a2a2 on near-black. Card labels and titles have contrast treatments for variable imagery. Interactive links have visible focus states. Navigation retains its original targets; footer text-link rows now follow the tighter reference rhythm.
- The Abdulmajid A. wordmarks and reference thumbnails, portrait, wide image, gallery assets, and wheel images are bundled locally. Social and contact links now use Abdulmajid’s details, and the About CTA opens LinkedIn. The external project URL remains a reference demo destination.

## Motion inventory

| Area | Observed source behavior | Rebuild |
| --- | --- | --- |
| Header | Page load. Opacity 0.001 → 1 and y +150 px → 0 over 500 ms, delays 0–400 ms in 100 ms steps. Curve cubic-bezier(.06, .82, .33, .96). | CSS keyframes and shared delay tokens. |
| Home and About wordmark and intro | Page load. Opacity 0.001 → 1 and y +25 px → 0 over 500 ms. Title delay 600 ms, intro delay 700 ms. Curve cubic-bezier(.12, .23, .5, 1). | CSS keyframes with the measured curve and delays. |
| Work and project titles | Page load. Same +25 px entrance. Work also uses FluidText line animation. | Shared title entrance. The additional FluidText line effect is simplified. |
| Work wheel | A 10-image wheel rotates around X at 27°/s. Y tilt −30°. Scroll can boost rotation up to 12× with 0.35 s decay. | 3D CSS transforms updated by requestAnimationFrame. The wheel pauses offscreen. |
| Cards | Link layer appears from +5 px over 500 ms. Source uses 1.2 s initial delay. Media hover scales 1 → 1.06 over 650 ms in and out using cubic-bezier(.121, 1.054, .525, 1). Titles slide up on hover. | IntersectionObserver entrances at 14% visibility, plus CSS hover/focus transitions. The first visible card overlays use the measured 1.2 s delay. |
| Home and About brand ring | One full rotation paced across the viewport traversal. Z tilt 15°, depth tilt −2°. Source smooths rotation with spring stiffness 120, damping 28 and mass 0.22. | 3D CSS letters driven by scroll and requestAnimationFrame with the measured spring constants. Static names render with reduced motion. |
| Dark panels, hero and project images | Source uses a viewport-relative WebGL edge bend and gloss. The distortion begins at about 65% viewport height, with extra response to scroll velocity. | Shared WebGL mesh deformation for project cards, gallery/cover images, portraits and dark panels. The viewport edge profile, scroll velocity response and subtle gloss are matched to live samples. DOM links, text and focus remain interactive; original surfaces provide reduced-motion and unavailable-WebGL fallbacks. See distortion-verification.md. |
| Utility links | Character roll upward on hover. The observed component uses 450 ms in, 400 ms out, 35 ms forward and 25 ms reverse stagger, with cubic-bezier(.34, 1.56, .64, 1). Some links have a magnetic pointer offset. | CSS character roll, shared tokens and keyboard focus equivalents. Magnetic offsets are omitted. |
| Compact menu | The reference keeps stacked compact navigation. | Native modal dialog with a fade/translation, Escape, focus trap and focus restoration. |
| Footer | Social, menu and contact links roll. Back to top scrolls the document. | Shared links and a smooth native anchor. |

Reduced motion retains brief fades and removes translations, hover zoom, scroll-linked media movement, and continuous rotation. Entrance content is readable when JavaScript is disabled. The implementation retains reference imagery, with customized Abdulmajid A. wordmarks. The Framer hosting badge is omitted.

## Historical verification

Chromium captures cover all nine routes at 1440, 768 and 390 px. Full-page comparison images are stitched from viewport frames so the reference’s viewport-bound WebGL layers remain visible. The review also contains selected hover and scroll frames. On Home, the rebuilt document height differed by 3 px at 1440 and 768, and by 11 px at 390. The two longest case studies differed by 29 px at 390 because of paragraph wrapping and vertical rhythm.

The production build, TypeScript, all route responses, image decoding, a 360 px overflow check, keyboard menu navigation, focus restoration, reduced motion, and no-JavaScript rendering passed. Automated axe checks on Home, Work, About, and a project detail at desktop and mobile widths returned zero violations.
