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
