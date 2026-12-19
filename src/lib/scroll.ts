/** Scrolls to a homepage section and moves keyboard focus to it. */
export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior })
    document.getElementById('main')?.focus({ preventScroll: true })
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : behavior, block: 'start' })
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  return true
}
