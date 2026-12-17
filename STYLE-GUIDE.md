# Style Guide

Auvant design system, taken from the Figma frame "Home Page" (1440px). Tokens and classes live in `src/app/globals.css`; the live reference is the `/style-guide` page (noindex). **Use these before writing new CSS.** Mobile and tablet sizes, hover/focus/disabled states and form styles are not in Figma.

## Sizing rules

- Sizes are in `rem`, not `px`.
- Line height is unitless (`1.2`, not `1.25rem`). Ratios keep the Figma value (60/52 = `1.154`).
- No fixed `width` or `height`: let content, padding and `aspect-ratio` set the size; use `max-width` or `min-height` where a limit is needed.

## Typography

Fonts are self-hosted from `src/fonts` with `next/font/local`: **Hedvig Letters Serif** 400 (`--font-heading`) and **Geist** 300-700 (`--font-body`). The footer wordmark is `public/images/auvant-wordmark.svg`. Do not add negative letter spacing to body text.

| Class | Desktop (1200px+) | Tablet | Mobile | Font |
| --- | --- | --- | --- | --- |
| `.heading-h1` | 52/60 | 44/52 | 36/42 | Serif, capitalize |
| `.heading-h2` | 48/52 | 40/46 | 32/38 | Serif, capitalize |
| `.heading-h3` | 32/40 | 28/36 | 24/32 | Serif, capitalize |
| `.heading-h4` | 24/28, -0.02em | same | same | Geist 500 |
| `.heading-h5` | 18/20 (card title) | same | same | Geist 500 |
| `.heading-h6` | 18/22, -0.5px (footer column) | same | same | Serif |
| `.text-quote` | 32/40 | 24/34 | 20/28 | Geist |
| `.text-stat` | 48/52 | 48/52 | 36/39 | Geist 500 |
| `.text-large` | 16/24 | | | Geist |
| `.text-body` | 15/20 (default) | | | Geist |
| `.text-small` | 14/16 | | | Geist |
| `.text-caption` | 12, 1.1 | | | Geist |

Gradient headings: add `.text-gradient-brand` (on light) or `.text-gradient-light` (on dark green).

**Eyebrow:** `<Eyebrow tone="dark|light">`, 14/16 with the three-circle icon, not uppercase.

## Colors

| Token | Value | Use |
| --- | --- | --- |
| `primary`, `foreground` | `#101010` | Text, primary buttons |
| `muted` | `#606060` | Secondary text |
| `subtle` | `#878787` | Small meta text |
| `secondary`, `green` | `#65a358` | Accent, links, active states |
| `background` | `#ffffff` | Page |
| `background-secondary` | `#f5f5f5` | Tinted sections |
| `surface` | `#fcfbfc` | Cards, closed FAQ rows |
| `border` | `#ededed` | Borders |
| `neutral-40` | `#d6d6d6` | Body text on dark |
| `background-tertiary`, `green-dark` | `#203433` | Dark panels |
| `green-deep` / `teal` | `#213534` / `#003946` | Dashboard details |
| `yellow` / `orange` | `#fff080` / `#f97316` | Highlights / warnings |

Contrast below WCAG AA (4.5:1) for small text, kept as designed: green on white 3.03, white on green 3.03, green on success tint 2.76, orange on white 2.8, subtle on white 3.59.

Accent and state tokens used by the home page: `black`, `neutral-15`, `notice`, `ready-bg`, `pill-dark`, `chart-actual`, `track`, `health-bg`, `health-text`, `watch-bg`, `watch-text`. The theme is declared with `@theme static`, so CSS modules can always use `var(--color-*)`. One-off gradient stops, shadows and translucent overlays inside illustrations stay as literal values next to the drawing they belong to.

## UI elements

- **Buttons:** `<Button text="Book a Demo" link="/contact" />`. Optional `variant` (`primary`, `secondary`, `link`), `size="sm"`, `caret`. Without `link` it renders a `<button>`. Geist 500. Primary hover: white fill, dark text, same ring, and the caret nudges right. Secondary hover: the primary's dark look.
- **Forms:** `.input-field` (8px radius, green border and ring on focus, `aria-invalid="true"` for errors), `.field-error`; `.input-line` is the underline-only field used on the contact card.
- **Pills and badges:** `.pill`, `.badge`, `.badge-neutral`, `.badge-watch`.
- **Grey section bands:** use `.section-tint` on a `<section>` (not `bg-background-secondary`), so the fluid background shows through it.
- **Navbar:** sticky white bar; full-screen menu below 1200px.
- **Link underline:** `.link-underline` draws a line in from the left on hover and out to the right after. Used by the navbar and footer links.

## Radius and effects

`rounded-chip` 6px, `rounded-card` 8px, `rounded-panel` 12px, `rounded-full` pills. `shadow-card`, `shadow-soft`, `shadow-tab`, `shadow-ring`.

### Scroll animations (`fd-animate`)

Add the attribute to any element; GSAP + ScrollTrigger handles the rest (`src/animations/initAnimations.js`).

| Value | Effect |
| --- | --- |
| `fade-up` | Rises 100px and fades in |
| `fade-in-up`, `fade-in-bottom` | Rises 80px and fades in |
| `fade-in-left`, `fade-in-right` | Slides 80px from the side |
| `child-*` variants | Same, applied to each direct child with a stagger |
| `heading-anime` | Per-character reveal for headings |

Initial hidden states live in the CSS file under "ANIMATION INITIAL STATES". Lenis provides smooth scrolling; `.scroll-locked` freezes the page while the mobile menu is open.

---

## Components and data attributes

| Use | For |
| --- | --- |
| `<Button text="…" link="…" />` | Every button |
| `<Container>` | The page gutter and 80rem content width. `padded={false}` inside a panel that already has padding |
| `<SplitFeature variant="left\|right">` | A visual beside text, mirrored by `variant` |
| `<Accordion items={[{ question, answer }]} />` | Lists where one item is open at a time |
| `<FeatureCard icon title text />` | Icon card that turns green on hover (or when a `data-hover-group` parent is hovered) |
| `<StackCards>` | Cards that stick under the header and stack, shrinking as the next one lands. No `overflow-hidden` on any parent |
| `<Tabs tabs renderVisual intro />` | Tab section: 8s progress line, visual inside the tab below 62rem and beside it above |
| `data-rise` + `--step` (`rise(n)` from `ui/rise`) | Staggered slide-up entrance on any element |
| `<TeamCard photo name role />` | A cut-out portrait on the green backdrop with name and role |
| `<LogoCard logo name />` | A logo cell that turns green, with a white logo, on hover |
| `<Odometer value="$150" key={value} />` | A price that rolls to its new digits |
| `data-count` | A number that counts up once when seen. The element must hold one piece of text |
| `data-grow` | A bar that fills once from the left |
| `data-late` | On a block with an entrance: its numbers start with the bars |

Images use `next/image`. `width` and `height` describe the file; CSS classes set the rendered size.

Animations run only while their section is on screen: CSS ones are paused inside every `<section>` (`data-offscreen`), JavaScript loops must check `useInView`.

## Structure

### Page skeleton: use `<Container>`

Do not hand-write `padding-global` + `container-*` divs. Use the `Container` component (``src/components/ui/Container.jsx``), which renders a `padding-global` wrapper around a `container-*` div:

```jsx
<section className="section-padding">
  <Container>
    {/* content */}
  </Container>
</section>
```

| Prop | Default | Effect |
| --- | --- | --- |
| `size` | `"xlarge"` | `"small"`, `"medium"`, `"large"`, `"xlarge"` pick the max width; `"none"` renders no max-width container |
| `padded` | `true` | `false` drops the `padding-global` wrapper (full-bleed content) |
| `className` | `""` | Classes for the inner container (`grid`, `gap-*`, `space-y-*`) |
| `wrapperClassName` | `""` | Classes for the `padding-global` wrapper (e.g. `w-full`) |

Remove the padding or the container by prop where a layout needs it, instead of deleting wrapper divs:

```jsx
<Container size="medium" />            // narrower max width
<Container padded={false} />           // no padding-global wrapper
<Container size="none" />              // padding-global only, no max-width
<Container className="grid gap-10" />  // layout classes on the inner div
```

### Layout classes

| Class | Value | Use |
| --- | --- | --- |
| `.padding-global` | `1.25rem` inline; `2rem` from 768px; `5rem` from 1200px | Horizontal page gutter |
| `.section-padding` | `3rem` / `4rem` / `5rem` block | Vertical section spacing |
| `.container-small` | max `48rem` | Narrow text |
| `.container-medium` | max `62rem` | Articles |
| `.container-large` | max `76.5rem` | Standard content |
| `.container-xlarge` | max `80rem` | Full-width layouts |

### Breakpoints

Custom Tailwind breakpoints: `xsmall` 480px, `small` 768px, `medium` 992px, `large` 1200px, `xlarge` 1440px (Tailwind's default `sm`-`2xl` also work). Build mobile first.

### Spacing

Use Tailwind's spacing scale (`gap-4`, `py-16`, `space-y-4`). Prefer `gap` and `space-y` over margins. Common rhythm: `gap-2`/`gap-3` inside components, `gap-6`/`gap-12` between blocks, `py-16`-`py-20` per section.

---

## Utilities

Use Tailwind utilities for everything not covered above: `hidden`, `md:hidden`, `overflow-hidden`, `pointer-events-none`, `z-10`/`z-40`/`z-50`, `aspect-square`/`aspect-video`, `max-w-*`, `mx-auto`, `min-h-screen`. Only `.scroll-locked` and the layout, heading, text, eyebrow, button, input and link-underline classes above are custom.

---

## Rules of thumb

1. Use semantic color tokens, never raw hex values, in components.
2. Use heading **classes** to change look, heading **tags** to keep the outline correct (one `h1` per page, no skipped levels).
3. Section = `section-padding` > `<Container>`. Do not nest `<Container>` inside another padded container.
4. Keep brand values (colors, fonts, radius) in the CSS theme only. Change them there, then mirror on the other starter branch.
5. Animate with `fd-animate`; do not hand-roll scroll animations in components.
6. Keep contrast at WCAG AA: see the contrast list above and check any new pairing.
7. When you add a reusable class, document it here and mirror it in both starters.
