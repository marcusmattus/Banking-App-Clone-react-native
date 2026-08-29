# Privity — landing page, brand mark, design system

The first build of `canton-landing-page-prompt.md`: the six-section landing
page, the brand assets derived from the delivered lockup, and the shared
component system the dashboard is meant to import unchanged.

Lives in `web/` so the React Native app at the repository root is untouched.

## Run it

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

Next.js (App Router) · TypeScript · Tailwind v4 · React 19.

## Layout

```
app/
  globals.css              design tokens (@theme) + base layer + blotter motion
  layout.tsx               self-hosted Archivo / IBM Plex Sans / IBM Plex Mono
  page.tsx                 the six sections, in order
  api/offerings/route.ts   GET /api/offerings
  icon.svg, apple-icon.png
components/
  Blotter.tsx              the signature element
  brand/Logo.tsx           LogoMark (currentColor) and LogoLockup
  sections/                one file per landing-page section
  ui/                      the shared inventory the dashboard imports
lib/                       blotter rows, offering book, the demo party ID
public/brand/              lockup, mark, mono, favicon, apple-touch, source PNG
design-system-rules.md     token locations, component paths, asset conventions
```

## The one idea

Colour encodes visibility, not hierarchy. Paper is data you are party to;
`--withheld` is data you are not. `WithheldBlock` fills flat at the width the
value would have occupied — never blurred, because blur reads as "loading" and
implies the data is there. Brand purple appears in the mark, the primary button
and focus rings, and nowhere near a row, a figure or a status.

## Verified

- Renders without horizontal overflow at 375 px. The blotter drops to four
  columns and the withheld treatment survives the cut with values intact.
- Every text node clears WCAG AA against its composited ground, including the
  amber `--pending` on slate and the state pills on the paper row.
- All 19 interactive elements take a visible 2 px focus ring.
- Under `prefers-reduced-motion` the blotter renders resolved on first paint;
  the stream-in is pure CSS, so no JavaScript is involved either way.

## Not built here

The dashboard screens (`privity-ui-screens-prompt.md`) and the ledger,
Daml and Supabase work (`canton-dvp-build-prompt.md`). This page is the
tokens-and-components foundation those inherit. The Figma file described in
section 7 of the brief is the next step and needs a Figma workspace to publish
the variables into; `design-system-rules.md` is the input for it.
