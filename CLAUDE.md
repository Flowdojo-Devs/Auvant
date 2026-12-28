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

**Starting a new project from this starter?** Follow [INSTRUCTIONS.md](INSTRUCTIONS.md) (same file as on the `main` branch; keep them identical): kickoff questions, then files at the folder root, then live in the ShipStudio preview (ShipStudio owns the dev server), then style guide and typography, then page build, then launch checks. Do not add Claude or any AI as a commit co-author.

## Commands

Single Next.js package. There is no CMS: all content is static in the components.

```bash
npm install
npm run dev              # localhost:3000
npm run build
npm run lint
npm run typecheck
```

Env (`.env.local`, copy from `.env.example`): `NEXT_PUBLIC_SITE_URL`.

## Architecture

**Next.js App Router**, static content. Pages are composed in `src/app/*/page.js` from section components in `src/components/sections/`. Design system (tokens, typography, buttons, structure classes): `STYLE-GUIDE.md`; follow it and update it when adding reusable classes.

**Security-sensitive pieces.** `/api/contact` validates input but delivers nothing until a provider is wired in. Headers live in `next.config.mjs`.

**Styling and motion.** Tailwind CSS 4 tokens and component classes in `src/app/globals.css` (`.padding-global`, `.section-padding`, `.container-*`, `.heading-h1`-`h6`, `.text-*`, `.eyebrow`, `.button-*`, `.pill`, `.badge*`, `.input-field`); prefer them over new classes, and check `/style-guide`. Fonts are Geist (body, buttons) and Hedvig Letters Serif (headings), self-hosted from `src/fonts`. GSAP/ScrollTrigger (`src/animations/initAnimations.js`) is driven by `fd-animate` attributes; Lenis smooth scroll is in `src/providers/SmoothScrolling.jsx`. For a number that counts up or a bar that fills once on screen, add the `data-count` or `data-grow` attribute (`src/animations/dataAnimations.js`); don't write a new counter. Animations must only run while their section is on screen: CSS ones are paused automatically inside every `<section>` (`data-offscreen`), JS loops must use `useInView`.
