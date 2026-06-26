# QuickWheels Rental — Premium Car Rental Website

A cinematic, editorial-grade Next.js 15 site for a luxury car rental brand in Indore. Built with
TypeScript, Tailwind, GSAP, Framer Motion, Lenis smooth scroll, and an interactive 3D SUV built in
React Three Fiber.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** — full custom design system in `tailwind.config.ts`
- **GSAP + ScrollTrigger** — hero reveal, pinned horizontal destinations scroll
- **Framer Motion** — navbar, cards, in-view reveals, mobile menu
- **Lenis** — global smooth scroll (`components/providers/SmoothScroll.tsx`)
- **React Three Fiber + drei** — procedural 3D SUV in the hero (`components/three/`)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/                  Routes, layout, global styles
components/layout/     Navbar, Footer
components/sections/   Hero, BookingCard, Fleet, Services, Destinations, About, Contact
components/three/      Car3D (model) + CarScene (canvas/lighting/controls)
components/ui/         Particles, FloatingCard
data/                  fleet.ts, services.ts, destinations.ts — all real, edited copy
lib/utils.ts           cn() class merge helper
```

## Adding your own media (important)

Nothing in this build uses stock photography, stock video, or lorem ipsum — every placeholder is
an intentional gradient/typographic treatment so there are no broken-image icons out of the box.
To go fully real:

1. **Hero video** — drop a 10–20s loop at `public/videos/hero-loop.mp4` (1920×1080, muted, no
   audio needed) and a matching first-frame still at `public/images/hero-poster.jpg`. The `<video>`
   tag in `components/sections/Hero.tsx` already points to these paths.
2. **Fleet photography** — each car in `data/fleet.ts` already has an `image` field pointing at
   `public/images/fleet/<slug>.jpg`. Drop photos in and swap the gradient placeholder `div` in
   `components/sections/Fleet.tsx` for a Next.js `<Image src={car.image} ... />`.
3. **Destination photography** — same pattern via `data/destinations.ts` → `public/images/destinations/`.
4. **Logo mark** — the navbar/footer currently use a typographic "Q" mark in a bordered square.
   Swap for an SVG logo if you have one.
5. **Favicon & OG image** — drop `favicon.ico` into `app/` (Next.js picks it up automatically) and
   an `og-image.jpg` (1200×630) into `public/images/`, then add an `icons` and `openGraph.images`
   entry to the `metadata` object in `app/layout.tsx`.

## Design system reference

All tokens live in `tailwind.config.ts` and `app/globals.css`:

- **Colors** — `background` #050505, `card` #101010, `gold` #D4AF37, `ink` #F8F8F8, `ink-dim` #9CA3AF
- **Type** — Clash Display (`font-display`, loaded via Fontshare in `globals.css`), Inter
  (`font-sans`, via `next/font`), Space Grotesk (`font-mono`, used for eyebrows/labels)
- **Components** — `.btn-primary`, `.btn-ghost`, `.btn-icon`, `.field`, `.card`, `.glass`,
  `.glass-strong`, `.eyebrow`, `.section-label`, `.text-sheen`

## Notes

- The booking form and contact form are client-side only (no backend wired up) — they show a
  success state on submit. Wire `onSubmit` in `BookingCard.tsx` and `Contact.tsx` to your CRM,
  WhatsApp API, or email service when ready.
- The 3D SUV is fully procedural geometry (no external `.glb` model), so there's nothing to license
  or download — drag it to rotate (powered by `PresentationControls`).
- Reduced-motion users get GSAP/Framer animations skipped automatically via the
  `prefers-reduced-motion` block in `globals.css`.
