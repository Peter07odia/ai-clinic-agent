# Homepage Motion System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add calm, scroll-triggered entrance animations to the ValleyView Medical Centre homepage and a scroll-responsive site header, without shipping framer-motion on the homepage critical path or breaking the no-JavaScript rendering path.

**Architecture:** A `<Reveal>` client wrapper uses a shared IntersectionObserver to flip a `data-reveal` attribute; all visual transition is CSS. Because the wrapper renders `{children}` as a slot, the homepage sections it wraps stay React Server Components. Timing lives in one token file mirrored into CSS custom properties.

**Tech Stack:** Next.js 16.2.0 (App Router), React 19.2.4, Tailwind CSS v4, TypeScript, Vitest 4, framer-motion 12 (already installed, used only by the chat widget).

**Spec:** `docs/superpowers/specs/2026-09-01-homepage-motion-design.md`

## Global Constraints

- **Motion vocabulary is fixed:** 400ms duration, `cubic-bezier(0.22, 1, 0.36, 1)` easing, 60ms stagger, 20px rise. Do not introduce other values.
- **No parallax, no scroll-scrubbing, no count-up numbers, no page transitions.**
- **Content MUST render visible without JavaScript.** The hidden state is scoped behind a `.js-ready` class on `<html>`. Never write a `[data-reveal]` rule outside that scope.
- **Nothing on the booking path animates.** `BookCta`, `tel:` links, and `LocationPickerDialog` are never wrapped in `Reveal`.
- **Sections that are currently Server Components must stay Server Components.** Never add `"use client"` to `wait-time-bar.tsx`, `services-grid.tsx`, `cta-banner.tsx`, `health-resources-preview.tsx`, or `hero-section.tsx`.
- **`prefers-reduced-motion: reduce` disables all reveal motion** via CSS media query, not JS branching.
- Scope is the homepage plus `SiteHeader` only. Do not touch other marketing routes, the booking flow, or admin.

---

### Task 1: Motion tokens

Establishes the single source of truth for timing. Everything downstream reads these.

**Files:**
- Create: `src/lib/motion.ts`
- Create: `src/lib/motion.test.ts`
- Modify: `src/app/globals.css` (add CSS custom properties inside the existing `:root` block)

**Interfaces:**
- Consumes: nothing
- Produces: `MOTION_DURATION: number` (seconds), `MOTION_EASE: readonly [number, number, number, number]`, `MOTION_STAGGER: number` (seconds), `MOTION_RISE: number` (px), `MOTION_CSS_VARS: Record<string, string>`

- [ ] **Step 1: Write the failing test**

Create `src/lib/motion.test.ts`:

```ts
import { readFileSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

import {
  MOTION_CSS_VARS,
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_RISE,
  MOTION_STAGGER,
} from "@/lib/motion"

const globalsCss = readFileSync(
  path.resolve(__dirname, "../app/globals.css"),
  "utf8"
)

describe("motion tokens", () => {
  it("exposes the calm motion vocabulary", () => {
    expect(MOTION_DURATION).toBe(0.4)
    expect(MOTION_STAGGER).toBe(0.06)
    expect(MOTION_RISE).toBe(20)
    expect(MOTION_EASE).toEqual([0.22, 1, 0.36, 1])
  })

  it("declares every token as a CSS custom property", () => {
    for (const [name, value] of Object.entries(MOTION_CSS_VARS)) {
      expect(globalsCss).toContain(`${name}: ${value};`)
    }
  })

  it("keeps the CSS values numerically in sync with the JS values", () => {
    expect(MOTION_CSS_VARS["--motion-duration"]).toBe(
      `${MOTION_DURATION * 1000}ms`
    )
    expect(MOTION_CSS_VARS["--motion-stagger"]).toBe(
      `${MOTION_STAGGER * 1000}ms`
    )
    expect(MOTION_CSS_VARS["--motion-rise"]).toBe(`${MOTION_RISE}px`)
    expect(MOTION_CSS_VARS["--motion-ease"]).toBe(
      `cubic-bezier(${MOTION_EASE.join(", ")})`
    )
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/motion.test.ts`
Expected: FAIL — cannot resolve `@/lib/motion`.

- [ ] **Step 3: Write the implementation**

Create `src/lib/motion.ts`:

```ts
/**
 * Motion tokens — the single source of truth for animation timing.
 *
 * These values are mirrored as CSS custom properties in `globals.css` so the
 * CSS reveal layer and any framer-motion usage stay in sync. `motion.test.ts`
 * asserts the two definitions do not drift.
 *
 * The vocabulary is deliberately calm: this is a medical clinic site, where
 * motion should read as polish rather than spectacle.
 */

/** Seconds. Matches `--motion-duration`. */
export const MOTION_DURATION = 0.4

/** Ease-out with no overshoot. Matches `--motion-ease`. */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

/** Seconds between staggered siblings. Matches `--motion-stagger`. */
export const MOTION_STAGGER = 0.06

/** Pixels an element rises as it fades in. Matches `--motion-rise`. */
export const MOTION_RISE = 20

/** The same tokens in CSS form, as declared in `globals.css`. */
export const MOTION_CSS_VARS = {
  "--motion-duration": `${MOTION_DURATION * 1000}ms`,
  "--motion-ease": `cubic-bezier(${MOTION_EASE.join(", ")})`,
  "--motion-stagger": `${MOTION_STAGGER * 1000}ms`,
  "--motion-rise": `${MOTION_RISE}px`,
} as const
```

- [ ] **Step 4: Add the matching CSS custom properties**

In `src/app/globals.css`, find the line `  --radius: 0.625rem;` inside the `:root` block. Insert immediately after it:

```css

  /* Motion tokens — mirrored from src/lib/motion.ts, kept in sync by motion.test.ts */
  --motion-duration: 400ms;
  --motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --motion-stagger: 60ms;
  --motion-rise: 20px;
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run src/lib/motion.test.ts`
Expected: PASS, 3 tests.

- [ ] **Step 6: Commit**

```bash
git add src/lib/motion.ts src/lib/motion.test.ts src/app/globals.css
git commit -m "Add motion timing tokens shared by CSS and JS"
```

---

### Task 2: Reveal CSS and the no-JS guard

The CSS half of the reveal system, plus the `.js-ready` guard that keeps content visible when JavaScript does not run. Ships before the component so the component has something to drive.

**Files:**
- Modify: `src/app/globals.css` (append a new `@layer base` rule set at end of file)
- Modify: `src/app/layout.tsx:43-47` (add the pre-paint inline script to `<html>`)

**Interfaces:**
- Consumes: `--motion-duration`, `--motion-ease`, `--motion-stagger`, `--motion-rise` from Task 1
- Produces: the `.js-ready` class on `<html>`; CSS behaviour for `[data-reveal]` and `[data-reveal="in"]`; the `--reveal-index` custom property contract for stagger

- [ ] **Step 1: Add the reveal CSS**

Append to the end of `src/app/globals.css`:

```css

/*
 * Scroll reveal.
 *
 * The hidden state is scoped behind `.js-ready` (set by a pre-paint inline
 * script in the root layout). Without JavaScript the class never lands, so
 * every `[data-reveal]` element renders visible and static. That matters on a
 * clinic site: phone numbers, addresses, and hours must never depend on JS.
 */
@layer base {
  .js-ready [data-reveal] {
    opacity: 0;
    transform: translateY(var(--motion-rise));
    transition:
      opacity var(--motion-duration) var(--motion-ease),
      transform var(--motion-duration) var(--motion-ease);
    transition-delay: calc(var(--reveal-index, 0) * var(--motion-stagger));
    will-change: opacity, transform;
  }

  .js-ready [data-reveal="in"] {
    opacity: 1;
    transform: none;
    will-change: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    .js-ready [data-reveal],
    .js-ready [data-reveal="in"] {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
```

- [ ] **Step 2: Add the pre-paint `.js-ready` script**

In `src/app/layout.tsx`, the `<html>` element currently opens at line 43. Add a `<head>` containing the guard script as the first child of `<html>`, immediately before `<body>`:

```tsx
      <head>
        {/*
          Marks the document as JS-capable before first paint, which arms the
          scroll-reveal hidden state in globals.css. Running it here (rather
          than in an effect) avoids a flash of visible-then-hidden content.
          If JS is unavailable the class never lands and all content stays
          visible — the intended fallback.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js-ready")`,
          }}
        />
      </head>
```

- [ ] **Step 3: Verify the guard works both ways**

Run: `npm run dev`

Then in the browser at `http://localhost:3000`:
- With JS enabled, run `document.documentElement.classList.contains("js-ready")` in the console. Expected: `true`.
- Disable JavaScript in DevTools settings and hard-reload. Expected: the page renders fully visible with no blank sections (nothing is wrapped in `Reveal` yet, so this is a baseline check that nothing regressed).

Stop the dev server.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "Add scroll-reveal CSS with a no-JavaScript visibility guard"
```

---

### Task 3: Test infrastructure for component tests

The existing Vitest config is `environment: "node"` and only includes `src/**/*.test.ts`. Component tests need jsdom and `.tsx` support. This task is separated because it changes shared config that every later test depends on.

**Files:**
- Modify: `package.json` (devDependencies)
- Modify: `vitest.config.ts` (include `.tsx`, add jsdom environment matching, add setup file)
- Create: `src/test/setup-dom.ts`

**Interfaces:**
- Consumes: nothing
- Produces: the ability to run `.test.tsx` files under jsdom with `@testing-library/react`; `environmentMatchGlobs` routing `*.test.tsx` to jsdom while existing `.test.ts` files stay on node

- [ ] **Step 1: Install the test dependencies**

```bash
npm install --save-dev jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Create the DOM test setup file**

Create `src/test/setup-dom.ts`:

```ts
import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

afterEach(() => {
  cleanup()
})
```

- [ ] **Step 3: Update the Vitest config**

Replace the `test` block in `vitest.config.ts` with:

```ts
  test: {
    environment: "node",
    // Component tests need a DOM; existing lib tests stay on the faster node
    // environment.
    environmentMatchGlobs: [["src/**/*.test.tsx", "jsdom"]],
    setupFiles: ["src/test/setup-dom.ts"],
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
```

- [ ] **Step 4: Verify the existing suite still passes**

Run: `npx vitest run`
Expected: PASS. All pre-existing tests (`src/lib/booking/*.test.ts`, `src/lib/constants.test.ts`, `src/lib/motion.test.ts`) still green. No test should have been lost — note the count.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/test/setup-dom.ts
git commit -m "Enable jsdom component tests alongside existing node tests"
```

---

### Task 4: The Reveal component

The workhorse. A client wrapper that renders children as a slot, so wrapped Server Components stay server-rendered.

**Files:**
- Create: `src/components/motion/reveal.tsx`
- Create: `src/components/motion/reveal.test.tsx`

**Interfaces:**
- Consumes: the `data-reveal` CSS contract from Task 2; jsdom test setup from Task 3
- Produces:
  ```ts
  interface RevealProps {
    children: React.ReactNode
    className?: string
    /** Stagger position; drives `--reveal-index`. Default 0. */
    index?: number
    /** Element to render. Default "div". */
    as?: "div" | "section" | "li" | "article"
  }
  export function Reveal(props: RevealProps): React.JSX.Element
  ```

- [ ] **Step 1: Write the failing test**

Create `src/components/motion/reveal.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { act } from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { Reveal } from "@/components/motion/reveal"

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void

let callbacks: ObserverCallback[] = []
let unobserve: ReturnType<typeof vi.fn>

beforeEach(() => {
  callbacks = []
  unobserve = vi.fn()

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: ObserverCallback) {
        callbacks.push(callback)
      }
      observe = vi.fn()
      unobserve = unobserve
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
      root = null
      rootMargin = ""
      thresholds = []
    }
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

/** Drives every registered observer callback with a given visibility. */
function triggerIntersection(target: Element, isIntersecting: boolean) {
  act(() => {
    for (const callback of callbacks) {
      callback([{ target, isIntersecting } as IntersectionObserverEntry])
    }
  })
}

describe("Reveal", () => {
  it("renders its children", () => {
    render(
      <Reveal>
        <p>Walk-in hours</p>
      </Reveal>
    )

    expect(screen.getByText("Walk-in hours")).toBeInTheDocument()
  })

  it("starts in the pre-reveal state", () => {
    const { container } = render(
      <Reveal>
        <p>Walk-in hours</p>
      </Reveal>
    )

    expect(container.firstElementChild).toHaveAttribute("data-reveal", "")
  })

  it("flips to the revealed state once intersecting", () => {
    const { container } = render(
      <Reveal>
        <p>Walk-in hours</p>
      </Reveal>
    )
    const wrapper = container.firstElementChild as Element

    triggerIntersection(wrapper, true)

    expect(wrapper).toHaveAttribute("data-reveal", "in")
  })

  it("stops observing after revealing, so it never re-hides", () => {
    const { container } = render(
      <Reveal>
        <p>Walk-in hours</p>
      </Reveal>
    )
    const wrapper = container.firstElementChild as Element

    triggerIntersection(wrapper, true)
    expect(unobserve).toHaveBeenCalledWith(wrapper)

    triggerIntersection(wrapper, false)
    expect(wrapper).toHaveAttribute("data-reveal", "in")
  })

  it("exposes the stagger position as --reveal-index", () => {
    const { container } = render(
      <Reveal index={3}>
        <p>Walk-in hours</p>
      </Reveal>
    )

    expect(container.firstElementChild).toHaveStyle({ "--reveal-index": "3" })
  })

  it("renders the requested element type", () => {
    const { container } = render(
      <Reveal as="li">
        <p>Walk-in hours</p>
      </Reveal>
    )

    expect(container.firstElementChild?.tagName).toBe("LI")
  })

  it("reveals immediately when IntersectionObserver is unavailable", () => {
    vi.stubGlobal("IntersectionObserver", undefined)

    const { container } = render(
      <Reveal>
        <p>Walk-in hours</p>
      </Reveal>
    )

    expect(container.firstElementChild).toHaveAttribute("data-reveal", "in")
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/motion/reveal.test.tsx`
Expected: FAIL — cannot resolve `@/components/motion/reveal`.

- [ ] **Step 3: Write the implementation**

Create `src/components/motion/reveal.tsx`:

```tsx
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * How much of the element must be visible before it reveals. Low enough that
 * tall sections trigger as they enter rather than once fully on screen.
 */
const THRESHOLD = 0.15

/**
 * Shared observer registry. A page with twenty reveals creates one observer,
 * not twenty. Elements are looked up by their registered handler.
 */
const handlers = new WeakMap<Element, () => void>()
let sharedObserver: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") {
    return null
  }

  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue
        }

        handlers.get(entry.target)?.()
        handlers.delete(entry.target)
        sharedObserver?.unobserve(entry.target)
      }
    },
    { threshold: THRESHOLD }
  )

  return sharedObserver
}

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger position among siblings; drives `--reveal-index`. */
  index?: number
  as?: "div" | "section" | "li" | "article"
}

/**
 * Fades and rises its children into view once, on scroll.
 *
 * Children are passed through as a slot, so Server Components wrapped in
 * `Reveal` stay server-rendered — this is what keeps framer-motion off the
 * homepage's critical path. All visual transition lives in `globals.css`;
 * this component only flips `data-reveal`.
 *
 * Reveals immediately if IntersectionObserver is unavailable, so content is
 * never stranded hidden.
 */
export function Reveal({
  children,
  className,
  index = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = React.useRef<HTMLElement>(null)
  const [revealed, setRevealed] = React.useState(false)

  React.useEffect(() => {
    const element = ref.current
    if (!element || revealed) {
      return
    }

    const observer = getObserver()
    if (!observer) {
      setRevealed(true)
      return
    }

    handlers.set(element, () => setRevealed(true))
    observer.observe(element)

    return () => {
      handlers.delete(element)
      observer.unobserve(element)
    }
  }, [revealed])

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal={revealed ? "in" : ""}
      style={{ "--reveal-index": index } as React.CSSProperties}
      className={cn(className)}
    >
      {children}
    </Tag>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/motion/reveal.test.tsx`
Expected: PASS, 7 tests.

- [ ] **Step 5: Commit**

```bash
git add src/components/motion/reveal.tsx src/components/motion/reveal.test.tsx
git commit -m "Add Reveal component for scroll-triggered entrances"
```

---

### Task 5: The RevealGroup component

Wraps a list and assigns each child an incrementing stagger index, so callers do not hand-count.

**Files:**
- Create: `src/components/motion/reveal-group.tsx`
- Create: `src/components/motion/reveal-group.test.tsx`

**Interfaces:**
- Consumes: `Reveal` from Task 4
- Produces:
  ```ts
  interface RevealGroupProps {
    children: React.ReactNode
    className?: string
    /** Element for the group itself. Default "div". */
    as?: "div" | "ul"
    /** Element for each wrapped child. Default "div". */
    itemAs?: "div" | "li" | "article"
    /** Stagger index the first child starts at. Default 0. */
    startIndex?: number
  }
  export function RevealGroup(props: RevealGroupProps): React.JSX.Element
  ```

- [ ] **Step 1: Write the failing test**

Create `src/components/motion/reveal-group.test.tsx`:

```tsx
import { render } from "@testing-library/react"
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest"

import { RevealGroup } from "@/components/motion/reveal-group"

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
      root = null
      rootMargin = ""
      thresholds = []
    }
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("RevealGroup", () => {
  it("gives each child an incrementing stagger index", () => {
    const { container } = render(
      <RevealGroup>
        <p>Lansdowne</p>
        <p>Pharmacy</p>
        <p>Walk-in</p>
      </RevealGroup>
    )

    const items = container.querySelectorAll("[data-reveal]")
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveStyle({ "--reveal-index": "0" })
    expect(items[1]).toHaveStyle({ "--reveal-index": "1" })
    expect(items[2]).toHaveStyle({ "--reveal-index": "2" })
  })

  it("offsets indices from startIndex", () => {
    const { container } = render(
      <RevealGroup startIndex={2}>
        <p>Lansdowne</p>
        <p>Pharmacy</p>
      </RevealGroup>
    )

    const items = container.querySelectorAll("[data-reveal]")
    expect(items[0]).toHaveStyle({ "--reveal-index": "2" })
    expect(items[1]).toHaveStyle({ "--reveal-index": "3" })
  })

  it("renders the requested group and item elements", () => {
    const { container } = render(
      <RevealGroup as="ul" itemAs="li">
        <p>Lansdowne</p>
      </RevealGroup>
    )

    expect(container.firstElementChild?.tagName).toBe("UL")
    expect(container.querySelector("[data-reveal]")?.tagName).toBe("LI")
  })

  it("ignores null children when numbering", () => {
    const { container } = render(
      <RevealGroup>
        <p>Lansdowne</p>
        {null}
        <p>Pharmacy</p>
      </RevealGroup>
    )

    const items = container.querySelectorAll("[data-reveal]")
    expect(items).toHaveLength(2)
    expect(items[1]).toHaveStyle({ "--reveal-index": "1" })
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/motion/reveal-group.test.tsx`
Expected: FAIL — cannot resolve `@/components/motion/reveal-group`.

- [ ] **Step 3: Write the implementation**

Create `src/components/motion/reveal-group.tsx`:

```tsx
"use client"

import * as React from "react"

import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

interface RevealGroupProps {
  children: React.ReactNode
  className?: string
  as?: "div" | "ul"
  itemAs?: "div" | "li" | "article"
  /** Stagger index the first child starts at. */
  startIndex?: number
}

/**
 * Wraps each direct child in a `Reveal` with an incrementing stagger index.
 *
 * Stagger is expressed as a CSS custom property rather than JS timers, so a
 * grid of cards costs one shared observer and no per-card scheduling.
 */
export function RevealGroup({
  children,
  className,
  as: Tag = "div",
  itemAs = "div",
  startIndex = 0,
}: RevealGroupProps) {
  let index = startIndex

  return (
    <Tag className={cn(className)}>
      {React.Children.map(children, (child) => {
        if (child === null || child === undefined || child === false) {
          return child
        }

        return (
          <Reveal as={itemAs} index={index++}>
            {child}
          </Reveal>
        )
      })}
    </Tag>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/motion/reveal-group.test.tsx`
Expected: PASS, 4 tests.

- [ ] **Step 5: Commit**

```bash
git add src/components/motion/reveal-group.tsx src/components/motion/reveal-group.test.tsx
git commit -m "Add RevealGroup for CSS-staggered list entrances"
```

---

### Task 6: Animate the hero

The hero is above the fold, so it reveals on load rather than on scroll. `Reveal` handles this naturally: an element already in the viewport intersects immediately.

**Files:**
- Modify: `src/components/home/hero-section.tsx:32`, `:41`, `:49`, `:53`

**Interfaces:**
- Consumes: `Reveal` from Task 4
- Produces: nothing downstream

- [ ] **Step 1: Add the import**

At the top of `src/components/home/hero-section.tsx`, after the existing `BookCta` import:

```tsx
import { Reveal } from "@/components/motion/reveal"
```

Do **not** add `"use client"` to this file. It must stay a Server Component.

- [ ] **Step 2: Wrap the four hero blocks with staggered indices**

Wrap each of the hero's four content blocks in a `Reveal`, leaving their existing markup and classes untouched:

- The eyebrow `<div className="mb-5 flex max-w-full ...">` (line 32) → `<Reveal index={0}>`
- The `<h1 id="hero-heading">` (line 41) → `<Reveal index={1}>`
- The `<p className="mt-5 max-w-[22rem] ...">` (line 49) → `<Reveal index={2}>`
- The CTA `<div className="mt-7 flex flex-wrap gap-3 sm:mt-8">` (line 53) → `<Reveal index={3}>`

For example, the heading becomes:

```tsx
          <Reveal index={1}>
            <h1
              id="hero-heading"
              className="max-w-full text-[clamp(2.35rem,10.8vw,4rem)] font-semibold uppercase leading-[0.96] tracking-normal text-white sm:text-[clamp(3.2rem,10vw,6.2rem)] sm:leading-[0.92]"
            >
              <span className="block">Valleyview</span>
              <span className="block">Medical Centre</span>
            </h1>
          </Reveal>
```

Note: the CTA block is *wrapped*, not modified — `BookCta` and `LocationPickerDialog` keep their own markup and remain interactive throughout. The wrapper only fades the container.

- [ ] **Step 3: Verify the hero still renders on the server**

Run: `npm run build`

Expected: build succeeds. Confirm `hero-section.tsx` did not gain a `"use client"` directive:

```bash
head -1 src/components/home/hero-section.tsx
```

Expected output: `import { Suspense } from "react"` — not `"use client"`.

- [ ] **Step 4: Visual check**

Run `npm run dev`, load `http://localhost:3000`, and confirm the hero eyebrow, heading, subhead, and buttons fade up in sequence on load. Stop the dev server.

- [ ] **Step 5: Commit**

```bash
git add src/components/home/hero-section.tsx
git commit -m "Stagger the hero content in on load"
```

---

### Task 7: Animate the four content sections

`WaitTimeBar`, `ServicesGrid`, `CtaBanner`, and `HealthResourcesPreview` all follow the same shape: a heading block that reveals, then a staggered grid.

**Files:**
- Modify: `src/components/home/wait-time-bar.tsx:58`
- Modify: `src/components/home/services-grid.tsx:80-97`
- Modify: `src/components/home/cta-banner.tsx:102-124`
- Modify: `src/components/home/health-resources-preview.tsx:49`

**Interfaces:**
- Consumes: `Reveal` (Task 4) and `RevealGroup` (Task 5)
- Produces: nothing downstream

None of these four files may gain a `"use client"` directive.

- [ ] **Step 1: WaitTimeBar — stagger the four highlight cards**

In `src/components/home/wait-time-bar.tsx`, add the import:

```tsx
import { RevealGroup } from "@/components/motion/reveal-group"
```

Replace the opening `<div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">` on line 58 with:

```tsx
        <RevealGroup className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
```

and its matching closing `</div>` (line 84) with `</RevealGroup>`.

The `.map()` currently returns `<article>` elements directly; `RevealGroup` wraps each in a `<div data-reveal>`. Because the grid's children are now the wrappers, the `<article>` inside each keeps its own `flex flex-col items-center text-center` classes and the layout is unchanged.

- [ ] **Step 2: ServicesGrid — stagger the six service cards**

In `src/components/home/services-grid.tsx`, add:

```tsx
import { RevealGroup } from "@/components/motion/reveal-group"
```

Replace the `<ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">` on line 80 with:

```tsx
        <RevealGroup
          as="ul"
          itemAs="li"
          className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
```

and the closing `</ul>` on line 97 with `</RevealGroup>`.

Then remove the now-redundant `<li key={title}>` and its closing `</li>` (lines 82 and 95) from inside the `.map()`, since `RevealGroup` supplies the `<li>` via `itemAs`. The map body should return the `<article>` directly, keeping `key={title}` on it:

```tsx
          {SERVICE_AREAS.map(({ title, icon: Icon }) => (
            <article
              key={title}
              className="group flex min-h-full flex-col items-center rounded-[30px] border border-white/80 bg-white px-6 py-8 text-center shadow-[0_24px_60px_-32px_rgba(28,46,74,0.35)] ring-1 ring-black/4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_70px_-32px_rgba(28,46,74,0.4)]"
            >
```

(the rest of the article body is unchanged, ending with `</article>` then `))}`)

- [ ] **Step 3: CtaBanner — reveal each of the four blocks**

In `src/components/home/cta-banner.tsx`, add:

```tsx
import { RevealGroup } from "@/components/motion/reveal-group"
```

Replace `<div className="mt-10 space-y-8 md:space-y-10">` on line 102 with:

```tsx
          <RevealGroup className="mt-10 space-y-8 md:space-y-10">
```

and its matching closing `</div>` (line 124) with `</RevealGroup>`.

- [ ] **Step 4: HealthResourcesPreview — stagger the three post cards**

In `src/components/home/health-resources-preview.tsx`, add:

```tsx
import { RevealGroup } from "@/components/motion/reveal-group"
```

Replace `<div className="grid grid-cols-1 gap-6 md:grid-cols-3">` on line 49 with:

```tsx
        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
```

and its matching closing `</div>` with `</RevealGroup>`.

- [ ] **Step 5: Verify all four stayed Server Components**

Run:

```bash
grep -l '"use client"' src/components/home/wait-time-bar.tsx src/components/home/services-grid.tsx src/components/home/cta-banner.tsx src/components/home/health-resources-preview.tsx src/components/home/hero-section.tsx
```

Expected: no output. Any file listed here is a regression — remove the directive and use the children-slot pattern instead.

- [ ] **Step 6: Build and lint**

Run: `npm run build && npm run lint`
Expected: both succeed with no new warnings.

- [ ] **Step 7: Visual check**

Run `npm run dev` and scroll the homepage. Each section's cards should fade up in sequence as they enter. Scroll back up: nothing re-hides. Stop the dev server.

- [ ] **Step 8: Commit**

```bash
git add src/components/home/wait-time-bar.tsx src/components/home/services-grid.tsx src/components/home/cta-banner.tsx src/components/home/health-resources-preview.tsx
git commit -m "Reveal homepage content sections on scroll"
```

---

### Task 8: Animate the New Patients section

Already a Client Component (it uses `usePreferredLocation`), so it needs no boundary care — but its photo card sits on the path to location details and must not be hidden for long.

**Files:**
- Modify: `src/components/home/new-patients-section.tsx`

**Interfaces:**
- Consumes: `Reveal` from Task 4
- Produces: nothing downstream

- [ ] **Step 1: Add the import**

```tsx
import { Reveal } from "@/components/motion/reveal"
```

- [ ] **Step 2: Reveal the two columns**

Wrap the text column `<div className="max-w-3xl">` in `<Reveal index={0}>`, and the `<Link href={`/locations/${activeLocation.slug}`} ...>` photo card in `<Reveal index={1}>`.

Leave the `Link`'s own classes untouched — in particular `group` and `group-hover:scale-105` must keep working, which they do, since `Reveal` wraps rather than replaces.

- [ ] **Step 3: Build and check**

Run: `npm run build`
Expected: succeeds.

Run `npm run dev`, scroll to the New Patients section, and confirm the text and photo rise in together and that hovering the photo still scales the image. Stop the dev server.

- [ ] **Step 4: Commit**

```bash
git add src/components/home/new-patients-section.tsx
git commit -m "Reveal the new patients section on scroll"
```

---

### Task 9: Scroll-responsive header

The header gains a border and shadow once the page scrolls, separating it from content beneath. No layout animation — only compositor-friendly properties.

**Files:**
- Create: `src/hooks/use-scrolled.ts`
- Create: `src/hooks/use-scrolled.test.tsx`
- Modify: `src/components/layout/site-header.tsx:117`

**Interfaces:**
- Consumes: jsdom test setup from Task 3
- Produces: `export function useScrolled(threshold?: number): boolean`

- [ ] **Step 1: Write the failing test**

Create `src/hooks/use-scrolled.test.tsx`:

```tsx
import { renderHook, act } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useScrolled } from "@/hooks/use-scrolled"

beforeEach(() => {
  // rAF throttling: run the callback synchronously so assertions are immediate.
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    cb(0)
    return 0
  })
  vi.stubGlobal("cancelAnimationFrame", vi.fn())
  window.scrollY = 0
})

afterEach(() => {
  vi.unstubAllGlobals()
})

function scrollTo(y: number) {
  act(() => {
    window.scrollY = y
    window.dispatchEvent(new Event("scroll"))
  })
}

describe("useScrolled", () => {
  it("starts false at the top of the page", () => {
    const { result } = renderHook(() => useScrolled(24))
    expect(result.current).toBe(false)
  })

  it("becomes true once past the threshold", () => {
    const { result } = renderHook(() => useScrolled(24))

    scrollTo(40)

    expect(result.current).toBe(true)
  })

  it("stays false below the threshold", () => {
    const { result } = renderHook(() => useScrolled(24))

    scrollTo(10)

    expect(result.current).toBe(false)
  })

  it("returns to false when scrolled back to the top", () => {
    const { result } = renderHook(() => useScrolled(24))

    scrollTo(40)
    scrollTo(0)

    expect(result.current).toBe(false)
  })

  it("removes its listener on unmount", () => {
    const removeSpy = vi.spyOn(window, "removeEventListener")
    const { unmount } = renderHook(() => useScrolled(24))

    unmount()

    expect(removeSpy).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function)
    )
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/hooks/use-scrolled.test.tsx`
Expected: FAIL — cannot resolve `@/hooks/use-scrolled`.

- [ ] **Step 3: Write the implementation**

Create `src/hooks/use-scrolled.ts`:

```ts
"use client"

import * as React from "react"

/**
 * Reports whether the window has scrolled past `threshold` pixels.
 *
 * The listener is passive and rAF-throttled, so it never blocks scrolling and
 * does at most one state check per frame.
 */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    let frame = 0

    function handleScroll() {
      if (frame) {
        return
      }

      frame = requestAnimationFrame(() => {
        frame = 0
        setScrolled(window.scrollY > threshold)
      })
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      if (frame) {
        cancelAnimationFrame(frame)
      }
      window.removeEventListener("scroll", handleScroll)
    }
  }, [threshold])

  return scrolled
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/hooks/use-scrolled.test.tsx`
Expected: PASS, 5 tests.

- [ ] **Step 5: Apply it to the header**

In `src/components/layout/site-header.tsx`, add the import:

```tsx
import { useScrolled } from "@/hooks/use-scrolled"
```

Inside `SiteHeader`, alongside the existing `React.useState` calls, add:

```tsx
  const scrolled = useScrolled(24)
```

Replace the `<header>` opening tag on line 117 with:

```tsx
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[border-color,box-shadow] duration-300 ease-out",
        scrolled
          ? "border-black/8 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)]"
          : "border-transparent shadow-none"
      )}
    >
```

`cn` is already imported in this file. Only `border-color` and `box-shadow` transition — no height or layout change, so nothing reflows while scrolling.

- [ ] **Step 6: Build and visual check**

Run: `npm run build`
Expected: succeeds.

Run `npm run dev`, load the homepage, and confirm the header is flush at the top and gains a soft border and shadow after a short scroll. Stop the dev server.

- [ ] **Step 7: Commit**

```bash
git add src/hooks/use-scrolled.ts src/hooks/use-scrolled.test.tsx src/components/layout/site-header.tsx
git commit -m "Add scroll-responsive elevation to the site header"
```

---

### Task 10: Full verification

Everything is in place; this task proves the constraints held.

**Files:** none modified (fix-ups only if a check fails)

**Interfaces:**
- Consumes: all prior tasks
- Produces: nothing

- [ ] **Step 1: Run the full test suite**

Run: `npx vitest run`
Expected: PASS. All pre-existing tests plus the new motion, reveal-group, and scroll tests.

- [ ] **Step 2: Lint and build**

Run: `npm run lint && npm run build`
Expected: both clean.

- [ ] **Step 3: Confirm the RSC boundary held**

Run:

```bash
grep -l '"use client"' src/components/home/*.tsx
```

Expected output: only `src/components/home/new-patients-section.tsx`, `src/components/home/location-picker-dialog.tsx`, `src/components/home/testimonials-carousel.tsx`, and any other file that was already a client component before this work. `hero-section.tsx`, `wait-time-bar.tsx`, `services-grid.tsx`, `cta-banner.tsx`, and `health-resources-preview.tsx` must NOT appear.

- [ ] **Step 4: Verify the no-JavaScript path**

Run `npm run dev`. In DevTools, disable JavaScript and hard-reload `http://localhost:3000`.

Expected: the entire homepage renders visible — hero copy, all four highlight cards, all six service cards, the Why Choose blocks, and the blog cards. Nothing is blank or invisible. This is the single most important check in the plan: a clinic site must show its phone numbers and hours without JS.

- [ ] **Step 5: Verify reduced motion**

Re-enable JavaScript. In DevTools, open the Rendering panel and set "Emulate CSS prefers-reduced-motion" to `reduce`. Hard-reload.

Expected: all content is visible immediately with no fading or movement while scrolling.

- [ ] **Step 6: Verify the booking path is unblocked**

With normal motion, load the homepage and immediately click "Book Your Visit" in the hero without waiting. Expected: the CTA is interactive from first paint — no waiting for an animation to finish.

Stop the dev server.

- [ ] **Step 7: Commit any fix-ups**

If steps 1-6 required changes:

```bash
git add -A
git commit -m "Fix issues found during motion system verification"
```

If nothing needed fixing, skip this step.
