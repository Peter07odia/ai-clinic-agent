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
