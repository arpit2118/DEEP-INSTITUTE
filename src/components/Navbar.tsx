import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronDown, Clock, Mail, Menu, Phone, X, ArrowRight } from 'lucide-react'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'
import { Button } from './Button'
import { navItems } from '../data/navigation'
import { classes, programmeGroups } from '../data/courses'
import { site } from '../data/site'
import { useActiveSection } from '../lib/useActiveSection'

const sectionIds = navItems.filter((n) => n.section !== 'top').map((n) => n.section)

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(sectionIds, isHome)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  // On the homepage the header blends into the dark hero until the page is scrolled
  const dark = isHome && !scrolled

  const isActive = (section: string, route: string) =>
    isHome ? active === section : route !== '/' && pathname.startsWith(route)

  return (
    <>
      {/* Utility bar */}
      <div className="on-dark hidden border-b border-white/10 bg-navy-900 text-[0.8rem] text-white/75 lg:block">
        <div className="container-page flex h-10 items-center justify-between">
          <p className="flex items-center gap-2">
            <Clock className="size-3.5 text-gold" aria-hidden />
            <span>
              {site.hours.map((h) => `${h.short} ${h.time}`).join('  ·  ')}
            </span>
          </p>
          <div className="flex items-center gap-6">
            <a href={site.phone.href} className="flex items-center gap-2 transition-colors hover:text-white">
              <Phone className="size-3.5 text-gold" aria-hidden />
              {site.phone.display}
            </a>
            <a href={site.email.href} className="flex items-center gap-2 transition-colors hover:text-white">
              <Mail className="size-3.5 text-gold" aria-hidden />
              {site.email.display}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          dark
            ? 'on-dark border-white/10 bg-[#071536]'
            : 'border-line bg-white/95 shadow-[0_8px_30px_-18px_rgb(10_26_63/0.35)] backdrop-blur'
        }`}
      >
        <nav aria-label="Main" className="container-page flex h-[4.5rem] items-center justify-between gap-6">
          <Logo tone={dark ? 'light' : 'dark'} />

          <ul className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) =>
              item.section === 'courses' ? (
                <li key={item.label}>
                  <CoursesDropdown active={isActive(item.section, item.route)} dark={dark} />
                </li>
              ) : (
                <li key={item.label}>
                  <SmartLink
                    href={`/#${item.section}`}
                    aria-current={isActive(item.section, item.route) ? 'location' : undefined}
                    className={navLinkClass(isActive(item.section, item.route), dark)}
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={site.mobile.href}
              className={`hidden items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors sm:inline-flex ${
                dark ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-mist'
              }`}
            >
              <Phone className={`size-4 ${dark ? 'text-gold' : 'text-primary'}`} aria-hidden />
              <span className="hidden xl:inline">Call Now</span>
              <span className="xl:hidden">{site.mobile.display}</span>
            </a>
            <span className="hidden sm:block">
              <Button href="/#enquiry" size="sm" variant={dark ? 'gold' : 'primary'}>
                Enquire Now
              </Button>
            </span>
            <a
              href={site.mobile.href}
              aria-label={`Call Deep Institute on ${site.mobile.display}`}
              className={`grid size-11 place-items-center rounded-lg sm:hidden ${dark ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-mist'}`}
            >
              <Phone className="size-5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={`grid size-11 place-items-center rounded-lg xl:hidden ${dark ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-mist'}`}
            >
              <Menu className="size-6" aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} isActive={isActive} />
    </>
  )
}

function navLinkClass(active: boolean, dark = false) {
  return `relative rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-[0.2rem] after:h-[2px] after:origin-left after:rounded-full after:bg-gold after:transition-transform after:duration-300 ${
    dark
      ? active
        ? 'text-white after:scale-x-100'
        : 'text-white/70 hover:text-white after:scale-x-0 hover:after:scale-x-100'
      : active
        ? 'text-navy after:scale-x-100'
        : 'text-ink/70 hover:text-navy after:scale-x-0 hover:after:scale-x-100'
  }`
}

function CoursesDropdown({ active, dark }: { active: boolean; dark: boolean }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const timer = useRef<number>(undefined)
  const openedByHover = useRef(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onDoc = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        wrap.current?.querySelector<HTMLButtonElement>('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const enter = () => {
    window.clearTimeout(timer.current)
    if (!open) openedByHover.current = true
    setOpen(true)
  }
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 140)
  }

  return (
    <div
      ref={wrap}
      className="relative"
      onPointerEnter={(e) => e.pointerType === 'mouse' && enter()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          // A click right after hover-opening should keep the menu open, not close it
          if (open && openedByHover.current) {
            openedByHover.current = false
            return
          }
          openedByHover.current = false
          setOpen(!open)
        }}
        className={`${navLinkClass(active, dark)} inline-flex items-center gap-1`}
      >
        Courses
        <ChevronDown className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full left-1/2 z-50 mt-3 w-[34rem] -translate-x-1/2 rounded-xl border border-line bg-white p-2 shadow-lift"
          >
            <div className="grid grid-cols-2 gap-1">
              {programmeGroups.map((g) => (
                <div key={g.id} className="p-2">
                  <p className="px-3 pt-1 pb-2 text-[0.68rem] font-semibold tracking-[0.18em] text-gold-ink uppercase">
                    {g.range}
                  </p>
                  <ul>
                    {classes
                      .filter((c) => c.group === g.id)
                      .map((c) => (
                        <li key={c.id}>
                          <SmartLink
                            href={`/#${c.id}`}
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-mist"
                          >
                            <span className="block text-sm font-semibold text-navy">{c.label}</span>
                            <span className="mt-0.5 block text-xs text-muted">{c.subjects.join(' · ')}</span>
                          </SmartLink>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <SmartLink
              href="/#courses"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-between rounded-lg bg-canvas px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-mist"
            >
              View all learning programmes
              <ArrowRight className="size-4" aria-hidden />
            </SmartLink>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MobileMenu({
  open,
  onClose,
  isActive,
}: {
  open: boolean
  onClose: () => void
  isActive: (section: string, route: string) => boolean
}) {
  const panel = useRef<HTMLDivElement>(null)
  const [coursesOpen, setCoursesOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('button')?.focus())
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <m.div
            className="absolute inset-0 bg-navy/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <m.div
            ref={panel}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
              <span className="font-display text-lg font-semibold text-navy">Menu</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-lg text-navy hover:bg-mist"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-0.5">
                {navItems.map((item) => {
                  const act = isActive(item.section, item.route)
                  const cls = `flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-[1.02rem] font-medium transition-colors ${
                    act ? 'bg-mist text-navy' : 'text-ink/80 hover:bg-canvas'
                  }`
                  if (item.section === 'courses') {
                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          className={cls}
                          aria-expanded={coursesOpen}
                          aria-controls="mobile-courses"
                          onClick={() => setCoursesOpen((o) => !o)}
                        >
                          Courses
                          <ChevronDown className={`size-5 transition-transform ${coursesOpen ? 'rotate-180' : ''}`} aria-hidden />
                        </button>
                        {coursesOpen && (
                          <ul id="mobile-courses" className="my-1 ml-4 border-l border-line pl-2">
                            {classes.map((c) => (
                              <li key={c.id}>
                                <SmartLink
                                  href={`/#${c.id}`}
                                  onClick={onClose}
                                  className="block rounded-lg px-4 py-2.5 hover:bg-canvas"
                                >
                                  <span className="block text-[0.95rem] font-semibold text-navy">{c.label}</span>
                                  <span className="block text-xs text-muted">{c.subjects.join(' · ')}</span>
                                </SmartLink>
                              </li>
                            ))}
                            <li>
                              <SmartLink href="/#courses" onClick={onClose} className="block px-4 py-2.5 text-sm font-semibold text-primary">
                                All programmes
                              </SmartLink>
                            </li>
                          </ul>
                        )}
                      </li>
                    )
                  }
                  return (
                    <li key={item.label}>
                      <SmartLink
                        href={`/#${item.section}`}
                        onClick={onClose}
                        aria-current={act ? 'location' : undefined}
                        className={cls}
                      >
                        {item.label}
                        {act && <span className="size-1.5 rounded-full bg-gold" aria-hidden />}
                      </SmartLink>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-line p-5">
              <Button href="/#enquiry" className="w-full" size="lg">
                Enquire Now
              </Button>
              <Button href={site.mobile.href} variant="secondary" className="w-full" size="lg">
                <Phone className="size-4" aria-hidden /> Call {site.mobile.display}
              </Button>
              <p className="pt-1 text-center text-xs text-muted">
                {site.hours.map((h) => `${h.short} ${h.time}`).join(' · ')}
              </p>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
