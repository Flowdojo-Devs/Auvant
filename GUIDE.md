# Build Guide (Next.js + Sanity)

How to add pages, page-builder sections and blog content. Setup, scripts, environment variables and security notes are in [README.md](README.md). The Astro twin of this guide lives on the `astro-starter` branch; the content model and GROQ fragments are identical, only the file locations and rendering differ.

## How content flows

1. A **schema** in `src/sanity/schemaTypes/` defines the fields editors see.
2. A **GROQ fragment** in `src/sanity/queries/fragments/fragments.ts` selects those fields. Field names must match the schema `name` values exactly.
3. `npm run sanity:typegen` generates TypeScript types into `.sanity/sanity.types.ts` (imported as `@/sanity.types`).
4. A **React component** in `src/components/sections/` renders the typed data.
5. Editors create and publish content in `/studio`.

## Add a page-builder section (example: Features)

### 1. Schema: `src/sanity/schemaTypes/pageSections/features.ts`

```ts
export default defineType({
  name: "featuresSection",
  title: "Features",
  type: "object",
  icon: StackCompactIcon,
  fields: [
    defineField({ name: "heading", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "description", type: "string" }),
    defineField({ name: "buttons", type: "array", of: [{ type: "button" }] }),
    defineField({ name: "featureCards", type: "array", of: [{ type: "featureCard" }] }),
  ],
});
```

### 2. Register it

- Add it to `pageSectionsObjects` in `schemaTypes/pageSections/index.js` so it appears in the page builder.
- Add it to `schemaTypes` in `schemaTypes/index.js` so Sanity knows the type exists.
- Nested objects that are not standalone sections (e.g. `featureCard` in `objects/featureCard.ts`) go in `schemaTypes/index.js` only.

### 3. Fragment: `src/sanity/queries/fragments/fragments.ts`

```ts
export const featuresSectionFragment = /* groq */ `
  _type,
  heading,
  description,
  ${buttonsFragment},
  featureCards[] {
    _key,
    title,
    description,
    "image": image -> image { ${imageFragment} },
  }
`;
```

- Repeatable fields use `field[] { ... }`.
- `"image": image -> image { ... }` renames the output key (left), reads the `image` reference (right), follows it with `->`, and selects the target's `image` field. Reuse `imageFragment` for image fields.

Splice it into `pageBuilderFragment`:

```ts
_type == 'featuresSection' => {${featuresSectionFragment}}
```

### 4. Generate types

```bash
npm run sanity:typegen
```

### 5. Component: `src/components/sections/featuresSection.tsx`

```tsx
import { FeaturesSection } from "@/sanity.types";

export default function FeaturesSectionView({ section }: { section: FeaturesSection }) {
  const { heading, description, featureCards } = section;
  return (
    <>
      <h2>{heading}</h2>
      <p>{description}</p>
      {featureCards?.map((card) => (
        <div key={card._key}><h4>{card.title}</h4></div>
      ))}
    </>
  );
}
```

### 6. Register the component: `src/components/sections/page-sections.tsx`

```tsx
const SECTION_COMPONENTS: Record<PageSectionstype, ElementType> = {
  hero: Hero,
  cta: CTA,
  featuresSection: FeaturesSection,
} as const;
```

The key must equal the schema `name`, or the section renders a "Component not found" placeholder.

## Home page sections

The eleven Home sections (in `src/components/sections/home/`, the closing one in `sections/shared/`) are registered in `page-sections.tsx` under `HOME_COMPONENTS` (`homeHero`, `logoMarquee`, `workspace`, `timeline`, `process`, `dataSplit`, `integrations`, `clientStories`, `pricing`, `faqs`, `closingCta`). Each takes its fields as props and falls back to the design content. To make one editable, add a schema whose `name` is that key and whose field names match the component's props, then a fragment (steps 1 to 4 above). Image fields must be projected to a URL string in the fragment.

## Add a Sanity-powered page

Pages built from sections need no code: create a **Page** document in Studio and `/[slug]` renders it via `getPageQuery`.

For a dedicated page with its own fields:

1. Create the schema (singleton or document) and export it in `schemaTypes/index.js`.
2. Add it to the Studio sidebar in `src/sanity/structure/index.js`.
3. Add a route mapping in `src/sanity/presentation/resolve.js` (`mainDocuments`, `locations`) so Presentation can preview it.
4. Add a query using the shared fragments and a fetch helper in `src/sanity/queries.js` (`client.fetch(query, params, await getFetchOptions())`), returning a fallback when `client` is `null`.
5. Create the route under `src/app/`, render with fallback content, and export `generateMetadata`.
6. Run `npm run sanity:typegen` and publish content in `/studio`.

`/about`, `/contact` and the `/blog` index are static pages (no CMS document yet), the same as in the Astro starter.

## Blog

- Create an **Author** first, then a **Blog Post**.
- Required: title, slug, excerpt, date, category, author. Recommended: body, cover image + alt, SEO fields.
- Categories live on the `category` field in `schemaTypes/documents/blogPost.js`.
- `h2`/`h3` body blocks build the table of contents; related posts share the same category.
- With no Sanity config or no posts, `src/lib/sampleBlogs.js` provides fallback content.

## Visual editing

- `SanityLive` and `VisualEditing` are mounted in `src/app/layout.js` (editing UI only in draft mode).
- Presentation is configured in `sanity.config.js` (`previewMode.enable: "/api/draft-mode/enable"`). The route only accepts URLs signed by Sanity and needs `SANITY_API_READ_TOKEN`.
- A new document type needs a schema, a Studio structure entry and a `resolve.js` mapping to be editable visually.

## Styling and animation

Wrap page content in `<Container>` (`src/components/ui/Container`), never hand-written `padding-global` + `container-*` divs. Use the shared tokens and utilities in `src/app/globals.css` (see README) and `fd-animate` attributes; do not add new global classes or a second styling system. Both starters share one visual design: Plus Jakarta Sans, the purple/amber palette, the gradient hero and the pill navbar.

## Troubleshooting

- **Studio doesn't show a new schema:** restart `npm run dev`; check `schemaTypes/index.js`.
- **Published content doesn't show:** check `.env.local`, that the document is published, and that the schema `_type` matches the query.
- **Types stale or missing:** run `npm run sanity:typegen`.
- **"Component not found":** the `SECTION_COMPONENTS` key doesn't match the schema `name`.
- **Sanity images don't render:** `cdn.sanity.io` is allowed in `next.config.mjs`; the image field must be in the fragment and passed through `urlForImage`.
- **Studio scrolling is broken:** Studio must stay outside Lenis; `SiteShell.jsx` bypasses it on `/studio`.
- **Blank page:** published? `_type` matches? schema exported? fallback present? env set?

## Checklist for any new content type

1. Schema + export in `schemaTypes/index.js` (and `pageSections/index.js` for sections)
2. Fragment/query, then `npm run sanity:typegen`
3. Component or route with fallback content and metadata
4. Studio structure + `presentation/resolve.js` entry
5. `npm run lint && npm run typecheck`, then publish content in `/studio`
