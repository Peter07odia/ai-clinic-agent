// @vitest-environment jsdom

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
