# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

**This project is Auvant.** Current status, design source and decisions are in the context file below; update it when a section is finished or a decision changes.

@CONTEXT.md

## Working rules

- **Rule: before starting any project, read all the files in the starter.** Ask for permission first, naming the files to be read, and start work only after reading them.
- Build the Home page **one section at a time**: build, check in the preview, wait for approval, then start the next.
- Ignore Contact for now. The blog is being built as the Insights page (`/insights`).
- Sizes in `rem`; line height unitless (`1.2`, keeping the Figma ratio); **no fixed width or height** on anything (use padding, `max-width`, `min-height`, `aspect-ratio`).
- Buttons are always `<Button text="…" link="…" />` (`src/components/ui/Button.jsx`).
- Footer wordmark and other vector art come from Figma as SVG.

**Starting a new project from this starter?** Follow [INSTRUCTIONS.md](INSTRUCTIONS.md) (same file as on the `main` branch; keep them identical): kickoff questions, then files at the folder root, then live in the ShipStudio preview (ShipStudio owns the dev server), then style guide and typography, then page build, then Sanity (last), then launch checks. Do not add Claude or any AI as a commit co-author.

## Commands

Single Next.js package (Studio is embedded at `/studio`).

```bash
npm install
npm run dev              # localhost:3000 (+ schema type watcher)
npm run build            # sanity:typegen then next build
npm run lint
npm run typecheck
npm run sanity:typegen   # run after any schema or fragment change
```

Env (`.env.local`, copy from `.env.example`): `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SANITY_STUDIO_URL`, and the server-only `SANITY_API_READ_TOKEN` (Viewer token, never `NEXT_PUBLIC_`).

## Architecture

**Next.js App Router + embedded Sanity Studio** with live content (`next-sanity/live`) and Presentation visual editing. The Astro twin is on the `astro-starter` branch of the same repository; both share the content model, `fragments.ts`, design tokens and doc layout, so keep them in sync.

**Content-modeling loop** — anything Sanity-backed touches, in order:
1. Schema in `src/sanity/schemaTypes/`, registered in `schemaTypes/index.js` (and `pageSections/index.js` for sections).
2. Studio sidebar entry in `src/sanity/structure/index.js` and a mapping in `src/sanity/presentation/resolve.js` if it needs visual editing.
3. A GROQ fragment/query in `src/sanity/queries/` with field names matching the schema exactly, then `npm run sanity:typegen`.
4. A route in `src/app/` that fetches and renders with fallback content (the client is `null` without a project ID).

Worked examples: `GUIDE.md`. Design system (tokens, typography, buttons, structure classes): `STYLE-GUIDE.md`; follow it and update it when adding reusable classes.

**Page builder.** `page`/`homePage` documents hold a `pageSections` array. `src/components/sections/page-sections.tsx` maps each `_type` to a component via `SECTION_COMPONENTS`; a missing entry renders a "Component not found" placeholder.

**Security-sensitive pieces.** `/api/draft-mode/enable` must stay behind `defineEnableDraftMode` (Sanity-signed URLs). `SANITY_API_READ_TOKEN` is server-only. `/api/contact` validates input but delivers nothing until a provider is wired in. Headers live in `next.config.mjs`.

**Styling and motion.** Tailwind CSS 4 tokens and component classes in `src/app/globals.css` (`.padding-global`, `.section-padding`, `.container-*`, `.heading-h1`-`h6`, `.text-*`, `.eyebrow`, `.button-*`, `.pill`, `.badge*`, `.input-field`); prefer them over new classes, and check `/style-guide`. Fonts are Geist (body, buttons) and Hedvig Letters Serif (headings), self-hosted from `src/fonts`. GSAP/ScrollTrigger (`src/animations/initAnimations.js`) is driven by `fd-animate` attributes; Lenis smooth scroll is in `src/providers/SmoothScrolling.jsx` and skipped on `/studio`. For a number that counts up or a bar that fills once on screen, add the `data-count` or `data-grow` attribute (`src/animations/dataAnimations.js`); don't write a new counter. Animations must only run while their section is on screen: CSS ones are paused automatically inside every `<section>` (`data-offscreen`), JS loops must use `useInView`.
