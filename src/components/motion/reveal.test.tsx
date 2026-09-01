// @vitest-environment jsdom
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
