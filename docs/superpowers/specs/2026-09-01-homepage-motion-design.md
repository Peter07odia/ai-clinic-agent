# Homepage Motion System — Design

**Date:** 2026-09-01
**Status:** Approved for implementation
**Scope:** Homepage (`src/app/page.tsx`) and `SiteHeader`

## Goal

Add scroll-triggered entrance animations and scroll-responsive header behaviour to
the ValleyView Medical Centre homepage, without regressing Core Web Vitals,
accessibility, or the no-JavaScript rendering path.

The motion vocabulary is deliberately calm: short fades with a small upward rise.
This is a medical clinic. Motion should read as polish, not spectacle.

## Decisions

Three decisions were settled before design:

1. **Intensity — subtle and calm.** 400ms fades, 20px rise, 60ms stagger. No
   parallax, no scroll-scrubbing, no count-up numbers, no page transitions.
2. **Scope — homepage first.** Build the primitives, prove them on six sections
   plus the header. The other twelve marketing routes are a follow-up that reuses
   these primitives unchanged.
3. **Technique — hybrid.** CSS + IntersectionObserver for scroll reveals;
   framer-motion reserved for presence/exit (where it already ships); Tailwind
   classes for hover and tap.

## Architecture

Three layers, ordered by cost:

| Layer | Used for | Cost |
|---|---|---|
| Tailwind utility classes | hover, tap, focus | zero JS |
| `<Reveal>` / `<RevealGroup>` | scroll entrances | ~1KB, one shared observer |
| framer-motion | presence/exit only | already loaded for chat widget |

A single token file keeps all three in sync.

### Why not framer-motion for scroll reveals

`whileInView` would require `"use client"` on every animated section. Five of the
six homepage sections are currently Server Components. Converting them would ship
~34KB gzipped of framer-motion on the homepage's critical path and move their
markup into the client bundle.

The `children`-as-slot pattern avoids this entirely: a client wrapper renders
`{children}`, and those children stay server-rendered. This is documented in
`node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md`
under "Interleaving Server and Client Components" (verified against Next 16.2.0).

## Components

### `src/lib/motion.ts`

Single source of truth for timing. Exports JS constants for framer-motion:

```ts
export const MOTION_DURATION = 0.4          // seconds
export const MOTION_EASE = [0.22, 1, 0.36, 1]   // ease-out, no overshoot
export const MOTION_STAGGER = 0.06
export const MOTION_RISE = 20               // px
```

Mirrored as CSS custom properties in `globals.css` so the CSS layer reads the
same numbers:

```css
--motion-duration: 400ms;
--motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
--motion-stagger: 60ms;
--motion-rise: 20px;
```

These two definitions must not drift. `src/lib/motion.test.ts` asserts they match
by parsing `globals.css`.

### `src/components/motion/reveal.tsx`

`"use client"`. Roughly 45 lines.

- **Interface:** `{ children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'li' }`
- **Behaviour:** renders a wrapper carrying `data-reveal`. An IntersectionObserver
  sets `data-reveal="in"` when the element is ~15% visible, then unobserves it.
  Fires once; never re-hides on scroll-up.
- **Depends on:** `src/lib/motion.ts`, browser IntersectionObserver.
- **Does not:** manage its own children's timing — that is `RevealGroup`'s job.

Observers are shared through a module-level registry keyed by threshold, so a page
with 20 reveals creates one observer, not 20.

### `src/components/motion/reveal-group.tsx`

`"use client"`. Wraps a list; assigns each direct child an incrementing
`--reveal-index` CSS variable. Stagger is then pure CSS:

```css
transition-delay: calc(var(--reveal-index, 0) * var(--motion-stagger));
```

This means N staggered cards cost one observer and zero per-card JS.

### CSS (in `globals.css`)

```css
.js-ready [data-reveal] {
  opacity: 0;
  transform: translateY(var(--motion-rise));
  transition:
    opacity var(--motion-duration) var(--motion-ease),
    transform var(--motion-duration) var(--motion-ease);
  transition-delay: calc(var(--reveal-index, 0) * var(--motion-stagger));
}

.js-ready [data-reveal="in"] {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .js-ready [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

## Two safety rules

These are the load-bearing constraints. Both are non-negotiable.

### 1. Content must be visible without JavaScript

A reveal that starts at `opacity: 0` renders an invisible page if JS fails to
load or errors. On a clinic site, that hides phone numbers, addresses, and
opening hours from someone who may need them urgently.

Mitigation: the hidden state is scoped behind `.js-ready` on `<html>`, set by a
synchronous inline script in the root layout before first paint. No JS means no
`.js-ready` means everything renders visible and static. The script runs before
paint, so there is no flash of visible-then-hidden content.

### 2. Nothing on the booking path animates in

`BookCta`, `tel:` links, and the location picker render immediately at full
opacity, never wrapped in `Reveal`. Conversion-critical and accessibility-critical
UI does not wait on an observer.

## Per-section treatment

| Section | Current type | Treatment | Stays RSC |
|---|---|---|---|
| `HeroSection` | Server | Headline, subhead, CTA rise on load, 80ms stagger. No scroll trigger — above the fold. | yes |
| `WaitTimeBar` | Server | 4 highlight cards stagger in | yes |
| `NewPatientsSection` | Client | Text column and photo card reveal together; keeps existing `group-hover:scale-105` | n/a |
| `ServicesGrid` | Server | 6 cards stagger in; hover lift normalized to token | yes |
| `CtaBanner` | Server | Each of 4 blocks reveals on entry | yes |
| `HealthResourcesPreview` | Server | 3 post cards stagger in | yes |
| `SiteHeader` | Client | Border + shadow appear after ~24px scroll | n/a |

`SiteHeader` uses a `scroll` listener with `{ passive: true }`, rAF-throttled,
toggling a single boolean state. It does not animate height or layout — only
`border-color` and `box-shadow`, both compositor-friendly.

## Testing

The existing vitest setup is `environment: "node"` with `include: ["src/**/*.test.ts"]`
and no DOM library. Component tests therefore require adding `jsdom`,
`@testing-library/react`, and `@testing-library/jest-dom` as devDependencies, plus
widening `include` to `.tsx` and adding a jsdom environment for the motion tests.

Tests to write:

1. `src/lib/motion.test.ts` (node env) — asserts the JS constants and the CSS
   custom properties in `globals.css` hold the same values.
2. `src/components/motion/reveal.test.tsx` (jsdom env) — children render; wrapper
   carries `data-reveal`; flipping the observer callback sets `data-reveal="in"`;
   observer is disconnected after firing.

Verification beyond unit tests:

- `npm run build` — confirms the RSC boundaries actually held. Build output must
  not show the animated sections moving into the client bundle.
- `npm run lint`
- Manual check with reduced-motion enabled in OS settings.
- Manual check with JS disabled — full page content must be visible.

## Out of scope

- The twelve other marketing routes (follow-up, reusing these primitives)
- Booking flow step transitions
- Admin dashboard
- Parallax, scroll-scrubbing, count-up numbers, page transitions
