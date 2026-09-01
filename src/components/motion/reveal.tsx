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
/**
 * The constructor `sharedObserver` was built from. Rebuilt if the global
 * changes identity (only happens under test stubbing; in the browser
 * `IntersectionObserver` never changes, so this is a no-op check there).
 */
let observedCtor: typeof IntersectionObserver | undefined

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") {
    sharedObserver = null
    observedCtor = undefined
    return null
  }

  if (!sharedObserver || observedCtor !== IntersectionObserver) {
    observedCtor = IntersectionObserver
    sharedObserver = new IntersectionObserver(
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
  }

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
