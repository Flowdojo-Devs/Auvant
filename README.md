# Auvant

Marketing site for Auvant (AI-powered capital advisory for enterprise finance). Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP/Lenis animations and a three.js background and phone. All content is static in the components; there is no CMS.

Design system: [STYLE-GUIDE.md](STYLE-GUIDE.md). Project status and decisions: [CONTEXT.md](CONTEXT.md).

## Getting started

Requirements: Node 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Site: <http://localhost:3000>

### Environment variables (`.env.local`)

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | production | Canonical origin, e.g. `https://www.example.com` |

`.env.local` is gitignored. Never commit secrets.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Next.js (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` |

## Routes

`/` home · `/about-us` · `/platform` · `/industries` · `/insights` · `/insights/[slug]` · `/products/*` · `/contact` · `/style-guide` · `/api/contact`

## Project structure

```txt
src/
  animations/   GSAP engine for fd-animate attributes and data attributes
  app/          Routes, layout, globals.css (Tailwind theme + utilities)
  components/
    fluid/      three.js page background
    layout/     Navbar, Footer, SiteShell
    sections/   One folder per page (home, about, platform, ...) plus shared/
    ui/         Button, Tabs, Accordion, cards and other shared pieces
  fonts/        Self-hosted Geist and Hedvig Letters Serif
  providers/    Animations + Lenis smooth scrolling
```

## Security notes

- **Contact form** posts to `/api/contact`, which validates input and checks origin and a honeypot. It returns `503` until you connect an email provider or CRM and add rate limiting.
- **Headers** (`next.config.mjs`): `frame-ancestors 'self'`, `nosniff`, Referrer-Policy, Permissions-Policy, HSTS. No script CSP is set because Next and GSAP need nonces.
