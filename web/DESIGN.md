# Curina — design system (code source of truth)

Figma is not versioned in this repo; tokens below are implemented in `src/app/globals.css` and Tailwind `@theme`.

## Typography (MVP)

| Role | Font | Fallback target |
|------|------|------------------|
| Display / H1–H3 | Fraunces (Google, `next/font`) | GT Sectra Fine |
| Body / UI | Inter Tight (Google) | Söhne |

Numerals in callouts: `font-variant-numeric: oldstyle-nums` on display class.

## Color

| Token | Hex | Use |
|-------|-----|-----|
| ivory | `#F5F1EA` | Page background |
| bone | `#E8E2D6` | Secondary surfaces |
| anthracite | `#1C1B17` | Primary text |
| stone | `#6B665C` | Secondary text |
| line | `rgba(28,27,23,0.12)` | Rules |
| accent | `#5C2B29` | Sparingly: links hover, rule accent |

No gradients, no glassmorphism, no marketing dark mode.

## Grid

- Max content width: `1280px` (`max-w-content` in theme)
- Gutters: `32px` at `lg`
- 12-column mental model; layout uses CSS Grid / flex as asymmetric editorial blocks, not card decks.

## Motion

- Framer Motion: ~12–20px translate, 400–600ms `easeOut`
- Lenis: smooth scroll via `LenisProvider` in root layout
- No autoplay video hero; optional silent subtle CSS-only detail only

## Imagery

No stock photography in production. Hero uses abstract editorial SVG (linen light). Replace with commissioned or licensed stills per brand guidelines in README/plan.

## Editorial charts

Five SVG React components in `src/components/editorial/`. Stroke = anthracite on ivory; single accent allowed per composition.
