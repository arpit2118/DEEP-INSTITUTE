import { classes } from './courses'

/**
 * Phase 1: main navigation scrolls to homepage sections so every link works today.
 * `route` records the planned Phase 2 page for each item.
 */
export type NavItem = { label: string; section: string; route: string }

export const navItems: NavItem[] = [
  { label: 'Home', section: 'top', route: '/' },
  { label: 'About Us', section: 'about', route: '/about' },
  { label: 'Courses', section: 'courses', route: '/courses' },
  { label: 'Deep Mathematics', section: 'publications', route: '/deep-mathematics' },
  { label: 'Faculty', section: 'faculty', route: '/faculty' },
  { label: 'Results', section: 'results', route: '/results' },
  { label: 'Gallery', section: 'gallery', route: '/gallery' },
  { label: 'Contact', section: 'contact', route: '/contact' },
]

export const courseMenu = classes.map((c) => ({
  label: c.label,
  hint: c.subjects.join(' · '),
  href: `/#${c.id}`,
}))
