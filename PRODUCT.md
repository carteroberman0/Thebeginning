# Captured Aerial — Product Context

## Register

brand

## Product Purpose

Marketing and booking website for Captured Aerial, a drone photography and videography company based in New Jersey. The site converts real estate agents, property developers, and homeowners into paying clients by showcasing aerial work and making it easy to book a shoot.

## Users

**Primary:** Real estate agents and brokers in New Jersey who need listing photos and video that make properties stand out. They are busy, results-driven, and care about turnaround time and final quality — not technical specs.

**Secondary:** Property developers and homeowners selling high-value homes who want premium media. They are willing to spend more for cinematic quality.

**Tertiary:** Event organizers and commercial clients exploring drone video for non-real-estate use.

All users arrive with intent — they already know they want aerial media. The site must quickly prove quality, build trust, and remove friction from booking.

## Brand

**Name:** Captured Aerial

**Tagline:** Drone Photography · New Jersey

**Voice:** Confident, precise, direct. No fluff. Speaks like a skilled professional who lets the work do the talking. Short sentences. Action-oriented CTAs.

**Tone:** Premium but approachable. Not corporate-cold, not casual-cheap. Think: a skilled tradesperson who also happens to have exceptional taste.

**Primary color:** Deep forest green — `#2d6119` (CSS var: `--brand`). Evokes precision, nature, NJ landscape.

**Background:** Near-black with green tint — `oklch(8% 0.018 145)`. Dark-mode site. Users are often browsing property listings in well-lit offices; a dark site makes the aerial photos pop by contrast.

**Accent:** Bright green `rgba(68, 190, 38, 1)` used sparingly for glows and active states only.

**Typography:** Montserrat (body, UI) + Cinzel (display headlines). Montserrat is geometric and clean; Cinzel adds authority to section titles.

## Anti-references

- **Stock-photo drone sites** that look identical: navy blue, gold accents, hero with a DJI logo watermark, generic "we fly drones" copy. Reject entirely.
- **Real estate portal aesthetic** (Zillow/Realtor.com): white backgrounds, rounded cards, friendly blue. Wrong register — Captured Aerial is a premium service, not a marketplace.
- **YouTube thumbnail energy:** oversaturated thumbnails, red arrows, giant text overlays. Cheap.
- **SaaS landing page clichés:** hero-metric cards, "trusted by X companies" logos, infinite feature rows. This is a trades business, not a software product.
- **Glassmorphism overload:** blur cards stacked on blur cards. Use glass effects only where they serve depth — hero card, navbar on scroll. Never as a default container.

## Strategic Principles

1. **Show before you tell.** Aerial photography sells itself. Lead with imagery and video; copy supports, never competes.
2. **One friction point per conversion step.** Home → Portfolio (see the work) → Services (understand pricing) → Contact (book). Remove any element that breaks this path.
3. **Dark canvas, bright subject.** The near-black background is intentional: it makes green landscapes, blue skies, and golden-hour shots look vivid without any photo editing tricks.
4. **Geometric 3D background = depth without distraction.** Slowly rotating wireframe houses, drones, and controllers in the background reinforce the brand theme without competing with content.
5. **Mobile is real.** Real estate agents browse on iPhones between showings. Every layout must be excellent at 390px, not just functional.
6. **Premium signals:** large imagery, tight typography, negative space. Never cram the page.

## Design System Notes

- CSS custom properties: `--brand`, `--brand-light`, `--text`, `--muted`, `--bg`, `--surface`
- Utility classes: `btn btn-green`, `btn btn-white`, `btn btn-glass`, `glass-card`, `glass-dark`, `glass-nav`
- Scroll animations: `ScrollReveal`, `ScrollStagger`, `StaggerItem` from `@/components/ui/scroll-reveal`
- Three.js background: `SiteBackground` → `ThreeBackground` (dynamic import, SSR-safe)
- Stack: Next.js 15 App Router, TypeScript, Tailwind CSS, framer-motion, @react-three/fiber
