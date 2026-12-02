/**
 * Motion tokens (design.md §4.2). Used by Motion (`motion/react`) and GSAP.
 * Durations are in seconds (both libraries use seconds).
 */
export const duration = {
  fast: 0.15, // hover, press, toggles
  base: 0.25, // cards, dropdowns, tabs
  slow: 0.4, // page transitions, modals, entrances (brand: 200–400 ms rise + fade)
} as const;

/** Standard entrance: rise slightly + fade in. */
export const entrance = { y: 16, duration: 0.4 } as const;

/** Cubic-bezier easings as tuples (Motion) — same curves as the CSS `--ease-*` tokens. */
export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** Same easings for GSAP (CustomEase-free approximations). */
export const gsapEase = {
  out: 'power3.out',
  inOut: 'power2.inOut',
} as const;

export const spring = {
  soft: { type: 'spring', stiffness: 260, damping: 26 },
} as const;

/** List / grid stagger, in seconds. */
export const stagger = 0.06;

/** Reduce-motion cap for fades (design.md §3: fades only, 150 ms max). */
export const reducedFade = duration.fast;
