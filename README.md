# Abdulmajid Portfolio

The personal portfolio of **Abdulmajid Abdurrahim**, a product design engineer and technical project manager based in Qatar. It includes Home, Work, About, and six project detail pages, with shared navigation, a shared contact footer, responsive layouts, and reduced-motion support.

## Stack

- Next.js 16.4.6 with the App Router and statically generated page routes
- React 19.2 and TypeScript 5.9
- Tailwind CSS 4 and shared CSS in `app/globals.css`
- Local Inter Display and IBM Plex Mono fonts through `next/font/local`
- Local images through `next/image`, CSS animation, and a WebGL surface effect with native-image fallbacks

## Local development

Use Node.js 24 LTS and npm. Install the exact dependency versions from the lockfile:

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. To check and run the production build:

```sh
npm run typecheck
npm run build
npm start
```

There is currently no configured lint command or unit-test suite. The production build also checks TypeScript. Browser verification should cover `/`, `/work`, `/about`, `/projects/syndicate`, and the mobile navigation at desktop and 375px widths.

## Environment variables

The application requires **no custom environment variables or API keys**. Contact and social destinations are public data in `data/site.ts`; project content is in `data/projects.ts`.

The optional local browser audit uses `PORTFOLIO_URL` to select the site under test and `NODE_PATH` to locate an externally installed Playwright package. These are test-runner settings, not application requirements. See [the audit notes](review/distortion-verification.md).

Keep `.env*`, credentials, `.vercel/`, dependencies, build output, and generated browser evidence out of Git. Never add secret values to documentation. Configure any future deployment secrets in the Vercel project settings; do not expose secrets through `NEXT_PUBLIC_` variables.

## Source layout

- `app/`: routes, metadata, local fonts, and shared styling
- `components/`: reusable page sections, project cards, footer, navigation, and motion
- `data/site.ts`: portfolio copy, profile, email, phone, and external links
- `data/projects.ts`: project slugs, case-study content, images, and related projects
- `public/media/`: local image and wordmark assets
- `automation/` and `engineering/`: retained standalone examples, separate from the Next.js app
- `cms/`: historical notes and SQL for the previous portfolio; not used by the current app
- `licenses/`: font license notices; preserve these files
- `review/`: design-reference and browser-audit notes; generated screenshots and reports stay local

The footer uses real social destinations, an `Email Me` mailto link, and a clickable Qatar phone number. The About CTA opens LinkedIn. The template purchase link has been removed. Some project case-study content, imagery, the About introduction, and the external project destination still come from the design reference; edit the data files when replacing that sample content.

## Deployment workflow

- Repository: <https://github.com/emmjaymedia/a-majid-portfolio>
- Release branch: `portfolio-nextjs`
- Vercel project: `a-majid-portfolio` (`prj_CvzePXXuhx2SdIw0WNuxstue2uER`)
- Live domain: <https://a-majid-portfolio-mauve.vercel.app>

The repository’s `master` branch also deploys to a second Vercel project. This release uses `portfolio-nextjs` and explicit deployments to the selected project, leaving the other production site untouched. Do not deploy the old `master` branch over the new portfolio.

Deploy to the **existing Vercel portfolio project**, preserving its domains and aliases. Confirm the project by its live domain before changing any settings.

1. Start from the existing GitHub repository and preserve its commit history. Push the reviewed changes to a non-production release branch first; do not force-push.
2. Use the Next.js framework preset, this application's directory as Root Directory, `npm ci` as the install command, and `npm run build` as the build command. Leave Output Directory on the Next.js default. Use Node.js 24.x. No custom application environment variables are required.
3. Create a preview from the release commit. Verify the four routes above, mobile wrapping, image loading, navigation, contact links, and browser errors.
4. Record the current production deployment ID, URL, commit, and domain aliases for rollback.
5. Stage a production deployment from the verified commit without assigning domains. Check that build before promoting it in the same Vercel project. A preview can use different environment settings, so production must also be verified.
6. Confirm the existing live domain serves the new portfolio. Keep the previous production deployment available for rollback through Vercel.

Avoid pushing to a connected production branch before the preview passes: Vercel Git integration can deploy that push immediately. The release report records the selected repository, branch, commit, preview URL, production URL, and rollback deployment.

## Attribution

The initial design and sample media were adapted from the [Paul Michel Framer reference](https://p-michel.framer.website/). This attribution describes the source design, not the owner of this portfolio. Retain the applicable template/media license and the Inter and IBM Plex Mono font notices in `licenses/`; this repository does not grant new rights to third-party artwork.
