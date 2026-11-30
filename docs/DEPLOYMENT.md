# Abdulmajid Portfolio deployment

Owner: Abdulmajid Abdurrahim.

## Confirmed target

- GitHub: https://github.com/emmjaymedia/a-majid-portfolio
- Release branch: `portfolio-nextjs`
- Vercel team: `emmjaymedia1-2632` (`team_xRos99gHwdoEKythiO7q0ehM`)
- Existing project: `a-majid-portfolio` (`prj_CvzePXXuhx2SdIw0WNuxstue2uER`)
- Live domain: https://a-majid-portfolio-mauve.vercel.app
- Framework: Next.js; Node.js 24.x; root: repository root
- Install: `npm ci`; build: `npm run build`; output: Next.js `.next`
- Application environment variables: none

The existing Git connection uses `emmjaymedia/a-majid-portfolio`. Its production branch is `master`, also watched by a second Vercel project. To avoid changing that second production site, this release is pushed to `portfolio-nextjs` and deployed explicitly to the project above. Future production releases must use the new release branch and the same explicit project target; deploying the old `master` revision would restore the old static application.

## Release sequence

1. Run `npm ci`, `npm run typecheck`, and `npm run build`. No lint script is configured.
2. Commit and push `portfolio-nextjs` without rewriting history.
3. Deploy a Preview for the exact commit to the existing project. Verify `/`, `/work`, `/about`, and `/projects/syndicate` at desktop and mobile widths, including images, navigation, footer links and console errors.
4. Stage a production build from that commit without assigning production domains. Verify it, then promote the staged deployment. Preserve deployment protection and all existing domains.
5. Verify the live domain. Record the release commit and resulting deployment URLs in the release report.

## Previous production / rollback record

Recorded before replacement on November 30, 2026:

- Deployment ID: `dpl_3pT22wmS29rmRRVh6kKMHvpxYDgP`
- Immutable URL: https://a-majid-portfolio-3xgj8zbk6-emmjaymedia1-2632.vercel.app
- Git commit: `490052b2f9b25e620fad09edde6f96d28eb440a6`
- Git branch: `master`
- Previous framework: static site (Other), `npm run build`, output `dist`, Node.js 24.x
- Public alias: `a-majid-portfolio-mauve.vercel.app`
- Existing additional aliases: `a-majid-portfolio-emmjaymedia1-2632.vercel.app`, `a-majid-portfolio-git-master-emmjaymedia1-2632.vercel.app`

For rollback, select the recorded deployment in this Vercel project's deployment history and use Rollback. This restores its existing build rather than rebuilding old code with the new Next.js settings. Verify the live domain afterward. A rollback can disable automatic production assignment; use a deliberate promotion for the subsequent release.

## Historical source

The old static site, CMS editor frontend, and its asset-import workflow remain recoverable from Git history. The new app does not expose their routes. Standalone examples under `automation/` and `engineering/`, and historical CMS SQL/notes, remain in the repository but are not part of this site's build.
