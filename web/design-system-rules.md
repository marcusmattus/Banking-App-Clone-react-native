# Privity design system — codebase rules

Emitted from the landing-page codebase so Figma work stays accurate against it.
Paths are relative to `web/`.

---

## 1. Token definitions

| What | Where | Form |
|---|---|---|
| Colour, type scale, radius | `app/globals.css`, inside `@theme` | Tailwind v4 CSS-first theme; each entry emits a CSS custom property **and** a matching utility |
| Font family bindings | `app/globals.css` → `--font-display` / `--font-sans` / `--font-mono` | point at the `next/font` CSS variables declared in `app/layout.tsx` |
| Base element styles | `app/globals.css`, `@layer base` | ground, body type, focus ring, tabular numerals |
| Blotter motion | `app/globals.css`, after the layers | plain `@keyframes` + `.blotter-row` / `.resolve-*` classes |

There is no `tailwind.config.js`. Tailwind v4 is configured entirely in CSS via
`@import "tailwindcss"` plus `@theme`; PostCSS wiring lives in
`postcss.config.mjs` (`@tailwindcss/postcss`).

### Colour tokens

```
--color-ink       #0b0d14   page ground
--color-slate     #14161f   raised panels, cards
--color-withheld  #262a38   redaction fill and every 1px border
--color-paper     #ecedf2   surfaces and text you are party to
--color-muted     #8a90a6   secondary text (AA on both ink and slate)
--color-brand     #6c40fb   mark, primary action, nothing else
--color-settled   #46a88c   confirmed settlement
--color-pending   #c6973f   offer awaiting acceptance
--color-rejected  #d9534f   ledger refusal

--color-settled-ink   #1a5c49
--color-pending-ink   #7a5810   the same states, for use on a --paper ground
--color-rejected-ink  #b3221e
```

Usage: `bg-ink`, `text-paper`, `border-withheld`, `bg-brand`, `text-settled`,
and so on. Opacity modifiers (`bg-settled/12`) are used for state pill tints.

**The semantic rule, which is load-bearing:** colour encodes *visibility*, not
hierarchy. Paper = data you are party to. Withheld = data you are not. Brand
purple never colours a row, a figure, a pill or a status — only the mark, the
primary button and focus rings. The `-ink` state variants exist because the dark
state colours do not clear AA on a paper row; do not reuse the dark ones there.

### Type tokens

```
--text-display-1  64px / 1.05 / -0.03em     Archivo 600–700
--text-display-2  48px / 1.05 / -0.025em
--text-display-3  32px / 1.10 / -0.02em
--text-body       17px / 1.6                IBM Plex Sans 400–500
--text-body-sm    15px / 1.6
--text-mono       14px / 1.45               IBM Plex Mono 400–500, tabular
--text-mono-sm    13px / 1.45
```

Fonts are loaded through `next/font/google` in `app/layout.tsx`, which
self-hosts and subsets them and sets `font-display: swap`. Do not swap Inter in
for body or Space Grotesk for display.

Every number, party ID, contract ID, timestamp and amount is mono and tabular.
`@layer base` turns on `font-variant-numeric: tabular-nums` for `.font-mono`.

### Geometry and elevation

`--radius-edge: 2px`, used as `rounded-[2px]`. Nothing is rounder. There are no
shadows anywhere in the codebase: elevation is `bg-slate` plus a 1px
`border-withheld` rule.

### Motion

One orchestrated moment — the hero blotter, ~1.4 s. Everything else is a 120 ms
colour transition (`duration-[120ms]`). The blotter animation is pure CSS, so
the `prefers-reduced-motion` block in `app/globals.css` lands every row on its
end state during first paint with no JavaScript involved.

---

## 2. Component library

| Component | Path | Props that map to Figma variants |
|---|---|---|
| `WithheldBlock` | `components/ui/WithheldBlock.tsx` | `width`, `height` |
| `Figure` | `components/ui/Figure.tsx` | `align` (left/right), `size` (mono/mono-sm) |
| `StatePill` | `components/ui/StatePill.tsx` | `state` × 6, `tone` (ink/paper), `size` (default/compact) |
| `Card`, `CardHeader` | `components/ui/Card.tsx` | — |
| `Button`, `ButtonLink` | `components/ui/Button.tsx` | `variant` (primary/ghost/destructive), `size` (md/sm) |
| `PartyId` | `components/ui/PartyId.tsx` | `head`, `tail` |
| `Field` | `components/ui/Field.tsx` | `error`, `hint` |
| `EmptyState` | `components/ui/EmptyState.tsx` | — |
| `Blotter` | `components/Blotter.tsx` | `animate` |
| `LogoMark`, `LogoLockup` | `components/brand/Logo.tsx` | `ground` (ink/paper) |

`StatePill` in Figma needs six state variants (`settled`, `pending`, `direct`,
`offer`, `rejected`, `withheld`) crossed with two tones. `Button` needs three
variants.

`WithheldBlock` is the primitive the whole design rests on. It preserves the
width a value would have occupied, fills flat, and carries
`aria-label="Withheld — you are not party to this transaction"`. It is **never**
blurred: blur reads as loading or paywall and implies the data is present but
obscured, which is not what the ledger does.

Landing-page sections live in `components/sections/` — one file per section, in
page order, composed by `app/page.tsx`.

---

## 3. Styling approach

- Tailwind v4 utilities in JSX. No CSS modules, no CSS-in-JS, no `style` props
  except for genuinely dynamic values (a withheld block's width, a progress
  bar's percentage, the blotter's `--i` stagger index).
- Class strings are composed with array `.join(' ')` in components that take a
  variant prop, and written inline elsewhere. There is no `clsx`/`cva`.
- Variant maps are module-level `Record<Variant, string>` constants above the
  component (see `Button.tsx`, `StatePill.tsx`). Add a variant by adding a row.
- Never pass a text-size utility through `className` to override a component's
  own — Tailwind's output order, not the string order, decides. Add a `size`
  prop instead, as `StatePill` does.
- Responsive: mobile-first. Mobile gutter is `px-4`, desktop `sm:px-8`, page
  width capped at `max-w-[1180px]`. The blotter drops from six columns to four
  (`TIME · INSTRUMENT · UNITS · STATE`) below `sm` and shrinks to 11px so the
  surviving values stay whole — a truncated figure is not a figure.

---

## 4. Icons and assets

There is no icon library. The page uses two glyphs (`⧉` copy, `✓` copied) as
text, and draws everything else — rules, bars, dots — with bordered or filled
divs.

Brand assets live in `public/brand/`:

| File | Use |
|---|---|
| `logo-lockup.svg` | mark + wordmark on an ink ground |
| `logo-lockup-light.svg` | same, wordmark in `--ink`, for paper grounds |
| `logo-mono.svg` | single `currentColor` fill, for embeds |
| `logo-mark.svg` / `logo-mark-mono.svg` | bars only |
| `favicon.svg` | bars only, square, gap widened so it survives 16px |
| `apple-touch-icon.png` | 180 px |
| `logo-source.png` | the delivered lockup the rest were derived from |

`app/icon.svg` and `app/apple-icon.png` are the copies Next.js serves as
favicons.

The wordmark in the SVGs is the delivered artwork vectorised from
`logo-source.png` (marching-squares contour trace, Ramer–Douglas–Peucker
simplified, even-odd fill). It is not re-set in a type family, and headline copy
is not restyled to match it — a wordmark is a drawn asset, not a type style.
Geometry, in source pixels: bar `227 × 62`, gap `47`, mark-to-wordmark `82.8`,
wordmark `728 × 250`. Clear space on all sides equals one bar height.

`--brand` `#6c40fb` is the median of the bar pixels in `logo-source.png`. The
`#6D3AF2` quoted in the original brief was eyeballed and is superseded.

On paper grounds the bars stay brand and the wordmark goes ink. Never place the
mark on a slate card that also holds a primary button — two purples at different
sizes in one panel compete.

---

## 5. Data and API

- `lib/blotter.ts` — hero rows. A withheld row carries **no values**, only the
  widths the values would have occupied. Model absence as absence.
- `lib/offerings.ts` — the offering book, served by `app/api/offerings/route.ts`.
- `lib/demo.ts` — the single party ID these pages speak as. Truncations derive
  from it; do not hardcode a second spelling.

---

## 6. Copy rules that the components enforce

- Ledger vocabulary is exact: *party*, *contract*, *holding*, *settled*,
  *pre-approval*, *transfer kind*. Never softened.
- Banned: *seamless*, *revolutionary*, *unlock*, *empower*, *next-generation*.
- An action keeps its name through the flow — `Subscribe` produces `Subscribed`,
  never `Success!`.
- Errors state what happened and what to do. `Field` renders them as direction,
  not apology. `EmptyState` explains what would appear and how to make it appear,
  and never carries an error tone.
- Never render an `offer`-kind transfer as settled. The copy and the state
  machine tell the same story or the product is lying.
