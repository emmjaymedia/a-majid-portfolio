# Abdulmajid Portfolio — viewport-edge distortion verification

Implemented and checked on November 30, 2026 against https://p-michel.framer.website/.

## Implementation

- `components/viewport-distortion.ts`: one transparent WebGL canvas, shared 24 × 96 subdivided mesh, image textures and solid dark surfaces. The deformation uses viewport coordinates, keeping the central card gap straight while the outside contours expand. It starts at 65% viewport height, affects the outer 29% on each side, and tapers slightly at the bottom. Base expansion is 0.065, with up to 0.065 additional expansion from scroll velocity. Velocity rises with a 45 ms time constant and decays with a 105 ms time constant. A faint 3% gloss follows the lower curve.
- `components/motion.tsx`: connects and cleans up the renderer on route changes alongside the existing entrance, wheel and brand-ring animations. Entrance observers also handle thin sections re-entering from above after fast scroll jumps, while retaining the 14% reveal threshold for entry from below.
- `app/globals.css`: transparent native surface styling only after successful rendering, a pointer-transparent canvas behind the DOM, and reduced-motion fallback. Card contrast shading is rendered into the mesh so it follows the curved edge. Also resets the unintended Tailwind `ring` utility shadow on the existing 3D brand ring.
- Existing card/gallery markup, content, links, breakpoints and layout dimensions are unchanged. Cards, project covers, galleries, About images, biography panels, project overview panels and profile panels use the shared renderer.

The renderer uploads visible images on demand, draws only intersecting surfaces, and stops requesting frames when scrolling/transitions settle. It caps canvas pixel density at 1.5. GPU textures, buffers, shaders, listeners and observers are released on cleanup. Image upload failures leave that image in the DOM. No WebGL, lost WebGL context, reduced motion and no JavaScript all retain native readable content. A lost context stays on fallback until navigation or a motion-preference change.

## Browser evidence

Chrome with clean profiles, production Next.js server at http://127.0.0.1:3001. Responsive viewports: 1440 × 1000, 768 × 1000 and 390 × 1000. This was desktop Chrome responsive testing, not physical iOS/Android device testing.

The reference was sampled on Home, Work and Syndicate, scrolling down and back up in small steps and pausing at multiple positions. Home cards were implemented and compared first, then the renderer was extended to the other surfaces. Matched screenshots are in `distortion/reference-*.png` and `distortion/local-*.png`.

`verify-distortion.cjs` checks:

- Home, Work, Syndicate and About at all three widths; 50 px scroll steps in both directions, plus large jumps and reversals.
- No horizontal overflow at sampled positions.
- No WebGL/runtime warnings or errors.
- No mesh draw calls after scrolling settles.
- Existing 1.06 card hover scale, keyboard-visible focus outlines, actual card clicks, browser Back and a single canvas after navigation.
- Live reduced-motion changes remove the renderer and restore original images.
- Simulated WebGL context loss restores original surfaces and scrolling leaves them readable.
- WebGL unavailable and JavaScript disabled: original images and actual card navigation still work.

Machine-readable results: `distortion/checks.json`. Follow-up checks after the final shading and cleanup refinements: `distortion/final-checks.json`. The final fast-jump reveal regression is checked separately in `distortion/rapid-entry-checks.json`. Screenshots include focus and reduced-motion states. The final production build (`npm run build`) completed successfully with TypeScript and all 11 generated pages.

This is a historical audit of the initial motion implementation. The optional audit script requires Playwright and Google Chrome on macOS; neither is an application runtime dependency. Install Playwright in a separate local tools directory, then run from the repository root (replace the tools path):

```sh
NODE_PATH=/absolute/path/to/browser-tools/node_modules PORTFOLIO_URL=http://localhost:3000 node review/verify-distortion.cjs
```

`PORTFOLIO_URL` can override the default production test URL. The script uses the installed macOS Chrome executable.

## Comparison and remaining differences

At 1440 px, the measured left contour on Home and Work matches the reference at all eight sampled screen heights (650, 700, 750, 800, 850, 900, 950 and 990 px). At these heights, the Home left edge is 72, 72, 70, 65, 56, 47, 39 and 37 px from the viewport edge. The gallery and dark panel differ by at most one pixel at their measurable sample heights. Raw measurements are saved in `distortion/edge-measurements.json`. This establishes a close sampled contour match, not pixel equality across every frame or browser.

The reference has sharper image detail than the existing Next.js optimized images, especially at 390 px. The card headings retain their original shadow and image shading. Later category-pill refinements use a 20% neutral tint, 12px backdrop blur, 115% saturation, and a subtle text shadow. Completed entry animations release their opacity layers so backdrop blur can sample the images. The existing wheel and brand-ring rendering/phase also differs from the reference. The gloss is visually close but uses a simpler lighting calculation. These differences remain; content, image optimization and unrelated animation styling were intentionally preserved.
