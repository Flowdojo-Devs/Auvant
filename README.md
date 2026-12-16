# Next Starter

A Next.js 16 + Sanity starter with a page-builder content model, an embedded Studio, visual editing, a blog, and GSAP/Lenis animations.

This is the `next-sanity` branch. The Astro equivalent lives on the `astro-starter` branch of the same repository; both share the same content model, section registry, design tokens and doc layout. See [GUIDE.md](GUIDE.md) for how to add pages, sections and blog content, and [STYLE-GUIDE.md](STYLE-GUIDE.md) for the design system. Starting a new project with Claude? It follows [INSTRUCTIONS.md](INSTRUCTIONS.md).

## Stack

- Next.js 16 (App Router), React 19, Tailwind CSS 4
- Sanity v5 with `next-sanity` (embedded Studio, Live content, Presentation / visual editing)
- GSAP + ScrollTrigger (`fd-animate` attributes) and Lenis smooth scroll
- Plus Jakarta Sans via `next/font/google` (self-hosted at build time)

## Getting started

Requirements: Node 20+, a [Sanity](https://www.sanity.io) account and project.

```bash
npm install
cp .env.example .env.local   # fill in your Sanity project ID + dataset
npm run dev
```

Site: <http://localhost:3000> · Studio: <http://localhost:3000/studio>

### Environment variables (`.env.local`)

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | Without it the site renders fallback content and `/studio` shows setup help |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | e.g. `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | yes | e.g. `2026-05-22` |
| `NEXT_PUBLIC_SITE_URL` | production | Canonical origin for `metadataBase` / canonical URLs |
| `NEXT_PUBLIC_SANITY_STUDIO_URL` | production | Studio origin, allowed to frame the site for visual editing |
| `SANITY_API_READ_TOKEN` | for drafts | **Server-only.** A Sanity *Viewer* token. Never prefix with `NEXT_PUBLIC_` |

`.env.local` is gitignored. Never commit tokens.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Next.js (Turbopack) + schema type watcher |
| `npm run build` | Generate Sanity types, then build |
| `npm run start` | Run the production build |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` |
| `npm run sanity:typegen` | Extract schema + regenerate types (run after every schema or fragment change) |

## Routes

`/` home · `/[slug]` CMS pages from the page builder · `/about` · `/contact` · `/blog` · `/blog/[slug]` · `/studio` (embedded Studio) · `/api/draft-mode/enable` · `/api/contact`

## Project structure

```txt
src/
  animations/initAnimations.js   GSAP engine for fd-animate attributes
  app/                           Routes, layout, globals.css (Tailwind theme + utilities)
  components/
    blog/                        BlogListing
    layout/                      Navbar, Footer, SiteShell (Studio bypasses Lenis)
    sections/                    page-sections.tsx registry + hero / cta / featuresSection
    ui/                          Button, Eyebrow, FaqSection, TestimonialCard
  lib/sampleBlogs.js             Fallback blog content
  providers/                     Animations + Lenis smooth scrolling
  sanity/
    client.js, env.js, image.js  Client (null without a project ID) and image builder
    lib/live.js                  defineLive (sanityFetch / SanityLive)
    queries.js, queries/         GROQ queries and fragments
    presentation/resolve.js      Visual-editing route -> document mapping
    schemaTypes/                 documents, singletons, pageSections, objects
    structure/                   Studio sidebar structure
  utils/get-base-url.ts          Site origin resolution
```

## Styling

`src/app/globals.css` holds the Tailwind 4 `@theme` tokens, fonts, layout utilities (`.padding-global`, `.section-padding`, `.container-*`), typography utilities (`.heading-h1`-`h6`, `.text-body`, `.eyebrow`), button styles (`.button-*`) and `.input-field`. Prefer these and the semantic color tokens (`bg-background`, `bg-primary`, `text-foreground`) over new global classes.

## Animations

Add `fd-animate` to elements, e.g. `<h2 fd-animate="heading-anime">` or `<div fd-animate="child-fade-up">`. Supported values live in `src/animations/initAnimations.js`: `fade-up`, `fade-in-up`, `fade-in-bottom`, `fade-in-left`, `fade-in-right`, their `child-` variants, and `heading-anime`.

## Security notes

- **Draft mode** only enables for URLs signed by Sanity (`defineEnableDraftMode`); redirects are relative-only. Keep `SANITY_API_READ_TOKEN` server-side and viewer-scoped.
- **Contact form** posts to `/api/contact`, which validates input and checks origin and a honeypot. It returns `503` until you connect an email provider or CRM and add rate limiting.
- **Headers** (`next.config.mjs`): `frame-ancestors` (self, `*.sanity.studio`, your Studio URL), `nosniff`, Referrer-Policy, Permissions-Policy, HSTS. No script CSP is set because Next and GSAP need nonces.
- Add your production domain to the Sanity project's CORS origins (credentials on) and nothing broader.
- Links and meta tags come from CMS editors; validate link schemes in the `link` schema if untrusted users get editor access.

## Architecture notes (vs. the Astro starter)

- Studio is **embedded** at `/studio`; the Astro starter runs it as a separate app in `studio/`.
- **Live visual editing** and draft mode are supported; Astro builds statically with no editor preview.
- Pages are server-rendered and fetch fresh content; Astro fetches once at build time.
- Env vars use `NEXT_PUBLIC_*`; Astro uses `PUBLIC_*`.

## Deployment

Vercel: import the repo, set the environment variables above, deploy. Elsewhere: `npm run build && npm run start`.

## License

MIT
