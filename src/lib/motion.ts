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
