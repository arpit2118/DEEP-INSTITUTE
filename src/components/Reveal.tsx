import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'framer-motion'

type Props = { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' }

/** Restrained fade-up on first view. Disabled for users who prefer reduced motion. */
export function Reveal({ children, className, delay = 0, as = 'div' }: Props) {
  const reduce = useReducedMotion()
  const Comp = as === 'li' ? m.li : m.div
  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}
