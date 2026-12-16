# Development issues log

Problems found while building Auvant. Add new ones at the top of the relevant table.
Last updated: 2026-12-16.

## Open

| # | Issue | Impact | Next step |
| --- | --- | --- | --- |
| 2 | No git author name or email on this machine | Nothing is committed yet (files on `feat/setup`) | Provide the name and email to use for this repo |
| 3 | Figma has no Contact us page frame (Insight/blog does exist: `131:32176`) | One requested page has no design | Share the frame, or approve designing it in the same style |
| 4 | Only 1440px frames in Figma | Mobile and tablet cannot be matched exactly | Share frames, or approve our own responsive layouts |
| 5 | No favicon supplied | Starter favicon still shows | Send a favicon |
| 6 | `npm audit`: 4 high, 18 moderate (`adm-zip`, `brace-expansion`, `js-yaml`, `tar` are the high ones) | Remaining fixes need more upgrades; some need `--force`, which is breaking | Review before launch; do not run `npm audit fix --force` |
| 7 | `next-sanity` is held at `~13.0` | 13.5 changes `sanityFetch` types and breaks the build in `src/app/[slug]/page.tsx` | Fix the section types when Sanity work starts, then unpin |
| 8 | `TestimonialCard.jsx` uses `<img>` (lint warning) | Unoptimised image | Switch to `next/image` when the component is restyled |
| 9 | Contact form has no delivery or rate limiting | `/api/contact` returns 503 | Pick a provider before launch |
| 10 | Starter branding still present (`next-starter`, Flowdojo logo, email) | Wrong brand if shipped | Replace during the style guide and launch phases |

## Resolved

| Issue | Fix |
| --- | --- |
| `next@16.2.6` had critical advisories | Upgraded `next` and `eslint-config-next` to 16.5.2; no critical advisories remain |
| `npm audit fix` moved `next-sanity` to 13.5 and broke build and typecheck | Pinned `next-sanity` to `~13.0` |
| Ship Studio dev server exited with `Invalid Option: --port` | `dev` script forwards arguments to `next dev` |
| Ship Studio dev server exited with `Task not found: ""next:dev"` (it runs the `dev` script without a shell, so quotes stay literal) | `dev` is now `node scripts/dev.mjs`; keep quotes out of it |
| Lint error: `<a>` used for internal links in `Footer.jsx` | Replaced with `next/link` |
| Unused `eslint-disable` comments in two SEO components | Removed |
| Two lockfiles (`yarn.lock` and `package-lock.json`) | Removed `yarn.lock`; the project uses npm |
