# Design System — Captured Aerial

## Overview

Captured aerial photography for real estate, commercial, and cinematic projects, based in New Jersey. The visual register is **brand** — design is the product on every page. Dark, atmospheric, premium; forest green drives all color decisions. Typography mixes Cinzel (display serif, gravitas) with Montserrat (body, clarity). The site runs light-mode with a tinted near-white background — the Three.js wireframe background shows through gaps between sections.

## Colors

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ffffff` | Page base (root) |
| `--surface` | `#f4f9f4` | Elevated surface |
| `--surface-2` | `#e8f2e8` | Deeper surface |
| `--brand` | `#2d6119` | Primary — forest green |
| `--brand-light` | `#437f25` | Hover/lighter brand |
| `--brand-dim` | `rgba(45,97,25,0.10)` | Brand tint backgrounds |
| `--text` | `#0d160b` | Body text (near-black, green-tinted) |
| `--muted` | `#5a7054` | Secondary text |
| `--border` | `rgba(45,97,25,0.14)` | Dividers, hairlines |
| `html` background | `#f7fbf7` | Actual rendered page bg (warm near-white) |

### Elevation shadows (brand-tinted)
```
--shadow-sm:  0 1px 3px rgba(45,97,25,0.06), 0 1px 2px rgba(0,0,0,0.04)
--shadow-md:  0 4px 16px rgba(45,97,25,0.08), 0 2px 6px rgba(0,0,0,0.04)
--shadow-lg:  0 8px 32px rgba(45,97,25,0.10), 0 4px 12px rgba(0,0,0,0.06)
--shadow-xl:  0 16px 48px rgba(45,97,25,0.12), 0 6px 18px rgba(0,0,0,0.07)
```

### Dark surfaces (hero, highlighted pricing card)
- Dark glass: `rgba(4,14,4,0.50)` + `backdrop-filter: blur(28px)`
- Pricing highlight: `rgba(20,50,10,0.72)` — dark forest panel

## Typography

| Role | Font | Weights |
|---|---|---|
| Display / headings | Cinzel (serif) | 400, 600, 700, 900 |
| Body / UI | Montserrat (sans-serif) | 300–900 |

### Scale
- Hero / page headings: `clamp(2rem, 5vw, 3.75rem)` — Cinzel, `font-black uppercase`
- Section headings: `clamp(2rem, 5vw, 3.75rem)` — SectionHead component
- Card headings: `text-[13px] font-extrabold tracking-[0.25em] uppercase`
- Body: `text-sm` / `text-base`, `leading-relaxed`
- Eyebrow chips: `text-[10px] font-extrabold tracking-[0.35em] uppercase text-brand`
- Price display: `clamp(2.5rem, 5vw, 3.5rem)` — `font-black`
- Buttons: `text-[0.75rem] font-extrabold tracking-[0.18em] uppercase`

## Elevation

Three elevation layers, ascending Z:
1. **z-0** — SiteBackground (Three.js WebGL, fixed, full-bleed)
2. **z-10** — Layout shell (Navbar, main, Footer)
3. **z-50** — Navbar (fixed, glass-nav on scroll)

### Surface classes
| Class | Surface | Blur |
|---|---|---|
| `.glass-card` | `rgba(255,255,255,0.68)` | `blur(22px) saturate(180%)` |
| `.glass-dark` | `rgba(4,14,4,0.50)` | `blur(28px) saturate(160%)` |
| `.glass-nav` | `rgba(247,251,247,0.80)` | `blur(22px) saturate(200%)` |

All glass surfaces use the gradient-border `::before` mask trick — 1 px paint ring. `glass-card` and `glass-dark` have a specular `::after` highlight on the top edge.

### Border radii
- Pills (buttons): `border-radius: 9999px`
- Cards / large surfaces: `rounded-2xl` (16px)
- Smaller components: `rounded-xl` (12px)
- Section containers: `rounded-2xl`

## Components

### SectionHead
Props: `eyebrow?` `title` `lede?` `center?`
- Eyebrow: 1.5 × 5 green bar + `text-[10px] font-extrabold tracking-[0.35em] uppercase text-brand`
- Title: Cinzel, fluid `clamp(2rem, 5vw, 3.75rem)`, `font-black uppercase`
- Lede: `text-base leading-relaxed max-w-2xl` in `--muted`

### PricingCard
- Default: `.glass-card` with `.btn-green` CTA
- Highlighted (`highlighted: true`): `.glass-dark` override at `rgba(20,50,10,0.72)` + `.btn-white` CTA
- Feature list: 1.5×1.5 dot (brand or green) + `text-sm`
- Hover: `hover:-translate-y-1` transition

### Buttons
Three variants, all pill-shaped with gradient-border `::before` and specular `::after`:
- `.btn-green` — primary CTA, forest gradient, green glow shadow
- `.btn-white` — on dark backgrounds, `rgba(255,255,255,0.12)`
- `.btn-glass` — on light pages, `rgba(255,255,255,0.70)` with brand-colored text

### Navbar
- Transparent on home hero (dark mode); `glass-nav` when scrolled or on inner pages
- Logo: `submark-white.png` on dark, `submark.png` on light
- Mobile: full-width dropdown with `rgba(247,251,247,0.96)` backdrop
- CTA: `.btn-green` (compact: `padding: 0.5rem 1.25rem`)

### ScrollReveal / ScrollStagger
Framer-motion wrappers. Animations: `fadeUp`, `fadeLeft`, `fadeRight`, `fadeDown`, `scale`. Default duration `0.7s`. Stagger delay `0.08–0.14s`.

## Do's and Don'ts

**Do:**
- Use CSS custom properties for all brand colors — never hardcode `#2d6119` in components
- Use `var(--text)` / `var(--muted)` / `var(--border)` in inline styles
- Cinzel for all headings (`h1`, `h2`, `h3` via `globals.css` rule)
- All buttons: `.btn` + variant modifier (`.btn-green`, `.btn-white`, `.btn-glass`)
- `prefers-reduced-motion` — the global `@media` block already handles it; don't add per-component exceptions
- Flat ruled lists (`border-t` hairline) for repetitive content (FAQ, equipment) — not cards

**Don't:**
- No gradient text (`background-clip: text`) — brand uses solid color hierarchy
- No side-stripe `border-left` accents — use full borders or `border-t` rules
- No nested cards — glass-card inside glass-card is wrong
- No emoji as icons — use inline SVG or Heroicons/Lucide
- No `text-black` / `text-white` hardcoded — use `var(--text)` or explicit `#ffffff` only for dark surfaces
- Don't add eyebrows to every section — use sparingly for top-of-page orientation only
