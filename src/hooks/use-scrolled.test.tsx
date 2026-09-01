// @vitest-environment jsdom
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
    const addSpy = vi.spyOn(window, "addEventListener")
    const removeSpy = vi.spyOn(window, "removeEventListener")
    const { unmount } = renderHook(() => useScrolled(24))

    const added = addSpy.mock.calls.find(([type]) => type === "scroll")
    expect(added).toBeDefined()

    unmount()

    const removed = removeSpy.mock.calls.find(([type]) => type === "scroll")
    expect(removed).toBeDefined()
    // identity, not "any function"
    expect(removed![1]).toBe(added![1])
  })
})
