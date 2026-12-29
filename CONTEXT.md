# Auvant: project context

Last updated: 2026-12-28.

## What it is
Marketing site for Auvant (AI-powered capital advisory for enterprise finance), built from the Flowdojo Next.js starter. Sanity was removed on 2026-12-28: content is static in the components and there is no CMS, Studio or `/blog` (Insights is the blog). Process: `INSTRUCTIONS.md`.

## Design source
- Figma: https://www.figma.com/design/lBOCiw2z97W0dCFwN3FlbH/Nikhil-s-Internal?node-id=131-25444&m=dev
- Home Page frame `131:25444`, 1440px only. Mobile and tablet layouts are our own design (approved approach).
- The Figma section `131:25443` also has About `131:28318`, Platform `131:29856`, Insight/blog `131:32176` and Industries `131:33401` frames. No Contact design.
- The footer follows the inner pages' version (`131:29816`: wordmark cropped to its top half) on every page, not the Home frame's full wordmark.

## Status
- Phase 0 (setup): done.
- Phase 1 (style guide, fonts, navbar, footer): built, feedback applied. Local only: `/style-guide` is a 404 in production builds.
- Phase 2 (Home page): next, section by section.
- Phase 3 (Sanity): dropped, Sanity removed from the project. Phase 4 (launch): not started.
- Repository: `nikhil257/Auvant` (public). Work goes to `dev/nikhil257`, authored by the developer only (no AI attribution). Ask before every push.

## Home sections
| # | Section | Figma node | Status |
| --- | --- | --- | --- |
| - | Navbar (header) | `131:25462` | Done |
| 1 | Hero with dashboard | `131:25488` | Done |
| 2 | Company logo strip | `131:26318` | Done |
| 3 | One workspace for every capital decision (tabs 02-04 use the Figma cards, `home/WorkspaceCards.jsx`) | `131:26336` | Done |
| 4 | From scattered numbers to a decision | `131:26557` | Done |
| 5 | From first question to board approval (three card sets chosen by hovering, focusing or tapping a step; `home/ProcessTabs.jsx`, `ProcessCards`, `ProcessSets.jsx`; first set active by default) | `131:26615` | Done |
| 6 | The data is everywhere | `131:26770` | Done |
| 7 | Plugs into the finance stack (arcs from 62rem up; below that the items are a centred, wrapping stack) | `131:27176` | Done |
| 8 | Client stories | `131:27235` | Done |
| 9 | Pricing | `131:27288` | Done |
| 10 | FAQs | `131:27402` | Done |
| 11 | Closing call to action | `131:27442` | Built, waiting for approval |
| - | Footer | `131:28278` | Done |

Fidelity check at 1440px done 2026-12-16 (report: `.design/home/fidelity-report.md`, local only). Colours are theme tokens, images use `next/image`, sections use `<Container>` and are composed directly in each `page.js` (there is no section registry).

`src/app/page.js` renders the finished sections from `src/components/sections/home/` (static content).

## About page (`/about-us`, Figma `131:28318`)
| Section | Figma node | Status |
| --- | --- | --- |
| Hero with photo slider | `131:28362` | Done |
| Our story (scroll fill, hover cards) | `131:28397` | Done |
| Stats | `131:28552` | Done |
| Four principles | `131:28566` | Done |
| From the boardroom (stacking cards, `ui/StackCards`) | `131:28599` | Done |
| Partners (`ui/TeamCard`) | `131:28677` | Done |
| Client logos (`ui/LogoCard`) | `131:28737` | Done |
| Closing CTA (shared `ClosingSection`) | `131:28980` | Built, waiting for approval |

Components are in `src/components/sections/about/`. The starter's `/about` page was replaced.

## Platform page (`/platform`, Figma `131:29856`)
| Section | Figma node | Status |
| --- | --- | --- |
| Hero with capital model dashboard (built in code) | `131:29857` | Done |
| Stats (shared `StatsSection`) | `131:30019` | Done |
| Six modules (`ui/Tabs`) | `131:30033` | Done |
| Ask Auvant AI (looping chat) | `131:30249` | Done |
| Onboarding, first login to board day | `131:30454` | Done |
| Security | `131:31212` | Done |
| FAQs (shared `FaqsSection`) | `131:31260` | Done |
| Closing CTA (shared `ClosingSection`) | `131:31300` | Done |

## Insights page (`/insights`, Figma `131:32176`)
| Section | Figma node | Status |
| --- | --- | --- |
| Hero with photo | `131:32177` | Done |
| Article grid with filters, search and pagination | `131:32241` | Done |
| Reading paths | `131:32465` | Done |
| Closing CTA (shared `ClosingSection`) | `131:32525` | Done |

Nav and footer "Insights" links point here. The starter's `/blog` routes were removed with Sanity.
The grid lists ten real articles (`sections/insights/articles.js`, text in `bodies.js`, generated from the developer's Word document). Article pages are at `/insights/[slug]`: hero, body with a table of contents built from the h2s and share buttons, More Insights, closing CTA (`closing.js`), footer. No Figma design; layout follows the developer's reference in our own styles. The article body enters as one block (`fd-parent fd-self`); its h2s have no heading reveal (developer's choice). Article 10 has no date yet and borrows the hero photo.

## Industries page (`/industries`, Figma `131:33401`)
| Section | Figma node | Status |
| --- | --- | --- |
| Hero with truck photo | `131:33402` | Done |
| Stats (shared `StatsSection`) | `131:33493` | Done |
| Six sectors (`ui/SectorCard`; the tilted green card is the hover state) | `131:33507` | Done |
| Challenge and how we solve it | `131:33666` | Skipped for now (user asked) |
| Sector Spotlight (`industries/SpotlightSection`: six sector panels stacked in one grid cell so nothing shifts, white-pill active tab, no autoplay; Technology and Automotive link to their case pages) | no Figma frame | Built, waiting for approval |
| Client logos (shared `LogoMarquee`) | `131:33731` | Done |
| Four steps (shared `FeatureCardsSection`) | `131:33749` | Done |
| Client Results (`industries/ResultsSection`, client component: the Energy, Healthcare and Consumer cards choose which result the green panel shows on hover, focus or click; all panels share one grid cell; Energy opens the Meridian panel, as in Figma) | `131:33782` | Done |
| FAQs (shared `FaqsSection`) | `131:33854` | Built, waiting for approval |
| Closing CTA (shared `ClosingSection`) | `131:33894` | Built, waiting for approval |

## Case studies (`/case-studies/[slug]`, no Figma design)
Six pages (meridian-holdings, energy, healthcare, consumer, technology, automotive) from the developer's documents `Auvant_Expanded_Case_Studies.docx` and `Auvant_Technology_and_Automotive_Case_Studies.docx`; layout follows flowdojo.in/case-studies in our theme. Data in `sections/cases/cases.js`, components in `sections/cases/CaseStudy.jsx` (hero with headline figure, four numbered sections with a sticky title, client quote in the green panel, more case studies, shared closing CTA). The Industries result cards link here. The Insights article on Meridian stays. Document text is verbatim; client descriptors, quotes and the photos are illustrative (reused from Industries and Insights). Technology (Lolvana Technology, Singapore, -18%) and Automotive (Vantor Automotive, Stuttgart, $600M) have no quote in their document, so their two quotes are placeholders. Healthcare (Kestrel Pharmaceuticals, Basel) and Consumer (Northgate Retail, Manchester) use the updated details and new photos; Meridian's contact is Joshua Alexandria. `MoreCases` shows the next three cases cyclically. Status: built, waiting for approval.

## Contact page (`/contact`, no Figma design)
| Section | Status |
| --- | --- |
| Hero: heading, email, next steps and form (`sections/contact/ContactHeroSection`; layout from the developer's reference) | Done; step copy and consent line need approval. Form delivers nothing yet, Privacy Policy links to `#` |
| Client stories (shared with Home) | Done |
| FAQs (shared `FaqsSection`) | Done |

## Capital Modelling product page (`/products/capital-modelling`, no Figma design)
Rebuilt on the Board Materials / Scenario Planning template at the developer's request; the hero is kept (shared `GradientHero` with `CapitalMockup`). Components are in `src/components/sections/products/`. The earlier platform cards, `PlatformStory` and `ScenarioBuilderSection` were removed. In the nav (Product menu).
| Section | Status |
| --- | --- |
| Hero (kept), What is a capital model, animated "One live model" illustration (`CapitalImpactSection`, `CapitalGrowth`: capital structure by entity and a 12-month liquidity runway), client quote | Built, waiting for approval |
| How it works (four steps, no "getting started" card), Entities and currencies (dark band with the globe) | Built, waiting for approval |
| Use cases (auto tabs), Modelling and judgement (dark band), Control and trust, Related, FAQs, closing CTA | Built, waiting for approval |

## Scenario Planning product page (`/products/scenario-planning`, no Figma design)
Replicates the layout of coframe.com/ai-revenue-optimization section by section (left-aligned split hero with an email field, mono eyebrows, two-line headings with the second line green, tinted dotted panels with small white cards, alternating light and dark bands). Copy and figures are ours and illustrative; fonts and colours are Auvant's. Skipped on purpose, as the developer asked: the customer-story block and the integrations block. Navbar, footer and closing CTA are ours. Components are in `src/components/sections/scenario/` (shared pieces in `bits.jsx`, styles in `scenario.module.css`). In the nav (Product menu).
| Section | Status |
| --- | --- |
| Hero (split, email field, `LogoMarquee` strip) | Built, waiting for approval |
| Product overview (three panels), Impact (refinancing test panel), client quote (first Home story) | Built, waiting for approval |
| Scenario types, How it works (four panels and a getting-started card) | Built, waiting for approval |
| Entities (dark band), Use cases (tabs with a changing panel), Modelling and judgement (dark band) | Built, waiting for approval |
| Control and trust, Related, FAQs (shared `FaqsSection`), closing CTA (shared `ClosingSection`) | Built, waiting for approval |

## Board Materials product page (`/products/board-materials`, no Figma design)
Uses the Scenario Planning page as its template (same band rhythm, mono eyebrows, tinted panels, auto tabs, dark bands); content and finance visuals are new. Hero is the shared `GradientHero` with a board pack window (`board/BoardMockup`). Components are in `src/components/sections/board/`; `QuoteSection`, `TrustSection` and `RelatedSection` (from `scenario/`) now take props. Copy and figures are ours and illustrative. In the nav (Product menu).
| Section | Status |
| --- | --- |
| Hero (`GradientHero` with `BoardMockup`), What are board materials, Impact (one pack page), client quote | Built, waiting for approval |
| What goes in the pack, How it works (four steps), Source of truth (dark band) | Built, waiting for approval |
| Use cases (auto tabs), Drafting and judgement (dark band), Control and trust, Related, FAQs, closing CTA | Built, waiting for approval |

## Auvant AI product page (`/products/auvant-ai`, no Figma design)
Four ordinary sections with no fixed or viewport heights (`sections/ai/AiStorySection`: `AiHero`, ask, features, dashboard). `AiHero` follows the shared gradient hero (centred badge, heading, two buttons, concentric rings with dots, floating cards) with the 3D phone in the middle; while it rests there `PhoneCanvas` fades its lower part into the page with a CSS mask on the canvas. The supplied iPhone 17 Pro model (`public/models/iphone-17-pro.glb`, compressed from the 17 MB original to about 0.65 MB: first strip the unused normal maps, tangents and the screen-off texture with a gltf-transform script (`prune({ keepAttributes: true })`; keep the OLED's small texture or its UVs are lost), then `gltf-transform optimize --compress meshopt --texture-compress webp --texture-size 512 --simplify false --palette false --join false --instance false`; keep the material names, the code finds `OLED`, `OLED_off`, `Glass` and `Frosted_glass` by name; its OLED mesh shows our screen texture, `OLED_off` is the Dynamic Island, the Apple logo is added in code) is drawn by three.js on one fixed canvas (`PhoneCanvas`); it measures the `[data-slot]` placeholders every frame and travels between them as they pass the middle of the screen (hero centre, ask left, features centre (the phone does a full flip on the way and arrives front-facing), then it fades into the dashboard `[data-dash]`). On screens under 75rem there is no WebGL (it would lag): each slot shows a pre-rendered picture of the same phone (`sections/ai/StaticPhone`, `public/images/ai/phone-0..3.webp`; re-render them if the phone or screens change). The answer UI (question, answer, bars, sources) is a canvas texture on the phone screen. Then `AiHowSection` (four steps), client quote, `TrustSection`, `RelatedSection`, FAQs, closing CTA. In the nav (Product menu, with a preview) and the footer. Copy and figures are ours and illustrative.
| Section | Status |
| --- | --- |
| 3D story (hero, ask, features, dashboard), How it works, quote, trust, related, FAQs, closing CTA | Built, waiting for approval |

## Decisions
- Metadata: every page sets its own `title` ("Page - Auvant") and `description`; the root layout sets the home title, `metadataBase` (from `NEXT_PUBLIC_SITE_URL`, falling back to https://www.auvantcapital.com, the live domain) and Open Graph basics. Favicon is the supplied `src/app/icon.svg` plus `src/app/apple-icon.png` (rendered from it).
- Navbar has a Product dropdown (desktop, hover or focus): the three product pages on the left, a small illustration of the hovered page on the right (`layout/ProductPreviews.jsx`). On mobile the three pages are listed under "Product". The footer's Product column links to the same pages.
- Dark bands end with `Points` (`scenario/bits.jsx`): three icon, title and text points in the same columns on every page. The globe (`scenario/Globe`) draws a drop shadow on the floor under it.
- Every tab section uses `<Tabs>` (`src/components/ui/Tabs.jsx`); its motion is set by attribute (`data-rise`, `data-tab*`, styled in `globals.css`). Platform tabs 02-06 use the Figma cards (`platform/PlatformCards.jsx`); their copy is still the Figma text.
- Shared across pages: `Navbar` and `Footer` (`src/components/layout/`, footer added by `SiteShell`) `ClosingSection` (props `heading`, `text`, `button`) `StatsSection` (prop `stats`) `FaqsSection` (props `heading`, `text`, `items`), `LogoMarquee` and `FeatureCardsSection` (props `eyebrow`, `heading`, `cards`), all in `src/components/sections/shared/`.
- Inner page template (`shared/GradientHero`, props `badge`, `heading`, `text`, `buttons`, `floaters`, `visual`, `label`): green gradient hero, centred heading, rings with dots, a product window rising from the bottom and floating cards. Reference: a fintech hero the developer supplied. Every new product or inner page starts with it; the page supplies its own `visual` and floaters (see `sections/products/CapitalHeroSection`).
- Footer credit: under the copyright, "Website by" and the Flowdojo logo (`public/images/flowdojo-logo.svg`, the light version darkened with `brightness-0`) linking to https://www.flowdojo.in; hover darkens the text and slides the logo 4px.
- `public/robots.txt` allows every crawler (search and AI bots); there is no sitemap yet. `.gitignore` also covers `.shipstudio-team/`, `Thumbs.db` and `.claude/worktrees/`.
- Images are WebP (compressed with `sharp`, which is a dependency); `public/` is about 5 MB. Dynamically built asset paths (`sector-${name}`, `step-${icon}`, `spot-${name}`, `path-${icon}`, `sec-${icon}`, `avatar-${n}`, `phone-${n}`) look unused to a text scan but are used: do not delete them. Unused `ui/FaqSection`, `ui/TestimonialCard` and the packages `@gsap/react`, `lucide`, `tailwind-merge`, `class-variance-authority` were removed on 2026-12-28.
- New theme tokens: `green-mid`, `green-soft`, `green-pale`, `green-ink`, `avatar`, `notice-soft`.
- Auvant AI phone: it passes behind the navbar when it scrolls past the top on laptops. The developer wanted the overlap reduced but rejected both fixes tried (drawing it above the navbar, and stopping it under the navbar), so it was left as it was. Open.
- Fonts: Geist and Hedvig Letters Serif (files supplied by the developer). Geist replaces Helvetica Neue on buttons.
- Motion: keep `fd-animate` and Lenis.
- Page transitions: React `<ViewTransition>` default cross-fade, no custom CSS (`layout/PageTransition`, keyed by pathname in `SiteShell`). Browser Back/Forward do not animate (React limitation).
- Entrance sequence: `fd-parent` on a section's outer blocks (`animations/revealSequence.js`, attributes documented there); heading first, the rest 0.2s later. Used by every section on all five pages (replaces `fade-up`). Inner animations stay as they are. Never put it on an element created after load: it would stay hidden.
- Every h1 and h2 in `components/sections` uses `fd-animate="heading-reveal"` (`animations/headingReveal.js`, GSAP SplitText, green leading edge; approved). Add it to new headings. Inside a `fade-up` wrapper the heading stays put and only its neighbours slide.
- Hero dashboard is built in code (not an image) so it can animate: counters, a moving chart, filling bars and five falling lines. It scales with its panel (`--u` = one Figma pixel); below 32rem it zooms in and skips the sidebar. Its background is baked to `public/images/hero/panel-bg.webp`.
- Hover, focus, disabled and form error states are our own.
- Low-contrast design colors are kept as designed (see `STYLE-GUIDE.md`).

- Fluid background (`components/fluid/`, three.js): mounted once in `layout/SiteShell`, so on every page. It affects the background only, never images or content. Settings in `fluidConfig.ts`; `pressureRetention` must stay under 0.5 or the fluid never settles. Page background is #F7F7F7 where it is used.

- No widows: `globals.css` sets `text-wrap: balance` on headings and `pretty` on running text, and `layout/NoWidows` joins the last two words of every text block with a non-breaking space (skips counters and split headings). Hero dashboard and other mock-up labels are included.
- Scenario Planning "Impact" shows the supplied `refinancing-test.svg` as an inline, animated component (`scenario/RefinancingTest`): cards rise in, lines draw left to right, bars fill, the cycle repeats every 9s.

## Open questions
- Card mockups in later sections: export from Figma as images, or build in code?
- The mobile menu will be redesigned later (developer will say how).
- Remaining Figma "Assets Prep" frame not yet applied: Mobile `156:5672`. The Home process step icons are still the plain 1, 2, 3 versions.
- Workspace tabs: below 62rem the visual opens inside the open tab; from 62rem up it sits on the right (rendered once, placed by JS).
- Timeline: Figma numbers the steps 01, 03, 04, 02; the site uses 01-04. Inactive steps at 50% opacity.
- Play-once numbers and bars use the `data-count` and `data-grow` attributes (`src/animations/dataAnimations.js`).
- Visual-plus-text rows use `<SplitFeature variant="left|right">` (`src/components/ui/SplitFeature.jsx`).
- Animations run only while their `<section>` is on screen: CSS ones are paused by `data-offscreen` (`src/animations/pauseOffscreen.js`); JS loops must check `useInView`.
- Client stories use Swiper (vertical). Photos do not move: a clip-path uncovers the next one. Stories 2 and 3 are illustrative quotes (no client photo or logo yet).
- Pricing: the monthly retainer price ($187.50) is assumed from "Save 20%"; needs confirming.
- Prices roll with `<Odometer value="$150" key={value} />` (`src/components/ui/Odometer.jsx`).
- Accordions use `<Accordion items={[{ question, answer }]} />` (`src/components/ui/Accordion.jsx`). Every FAQ now has its own answer.
- Every CTA points to a real page or section. Open: the Privacy Policy link on Contact still goes to `#` (no page or text yet); Log In goes to `/contact` (no client portal).
- Domain, contact form provider, Privacy Policy page, a real contact email (the form shows `auvant@email.in`).
- Copy: UK spelling throughout (modelling, programme, judgement); the product is always called Auvant AI. Home FAQs, Platform FAQs and Industries FAQs were written 2026-12-28 and need the developer's review; stories 2 and 3 on Home are illustrative.

## Environment notes
- Ship Studio normally runs the dev server on port 3559; do not start another if one is listening.
- Next.js generates `AGENTS.md` on dev start.

Other logs: `ISSUES.md`, `STYLE-GUIDE.md`.
