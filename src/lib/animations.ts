import type { Variants } from 'framer-motion'

// Shared animation variants used across all sections
// Framer Motion v12 requires `ease` to be typed as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const,
      delay: i * 0.1,
    },
  }),
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
      delay: i * 0.1,
    },
  }),
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const, delay: 0.4 },
  },
}
