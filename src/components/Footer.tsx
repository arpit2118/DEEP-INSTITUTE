import { ArrowUp } from 'lucide-react'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'
import { navItems } from '../data/navigation'
import { classes } from '../data/courses'
import { site, fullAddress, maps } from '../data/site'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-dark bg-hero text-white/70" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:gap-10 lg:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-6 font-display text-lg text-gold italic">{site.tagline}.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            An educational coaching institute in Greater Noida, established in 2009, supporting students of Classes 7 to 12
            with conceptual clarity and personal attention.
          </p>
          {site.social.verified && (
            <ul className="mt-6 flex gap-4 text-sm">
              {site.social.links.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer quick links">
          <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((n) => (
              <li key={n.label}>
                <SmartLink href={`/#${n.section}`} className="transition-colors hover:text-white">
                  {n.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer programmes">
          <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Programmes</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {classes.map((c) => (
              <li key={c.id}>
                <SmartLink href={`/courses/${c.id}`} className="transition-colors hover:text-white">
                  {c.label}
                </SmartLink>
              </li>
            ))}
            <li>
              <SmartLink href="/#publications" className="transition-colors hover:text-white">
                Deep Mathematics &amp; Science
              </SmartLink>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Contact</h3>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <a href={maps.view} target="_blank" rel="noopener noreferrer" className="block leading-relaxed hover:text-white">
              {fullAddress}
            </a>
            <p>
              <a href={site.phone.href} className="hover:text-white">{site.phone.display}</a>
              <span className="mx-2 text-white/30">·</span>
              <a href={site.mobile.href} className="hover:text-white">{site.mobile.display}</a>
            </p>
            <a href={site.email.href} className="block break-all hover:text-white">{site.email.display}</a>
          </address>
          <h3 className="mt-8 text-xs font-semibold tracking-[0.18em] text-white uppercase">Study Hours</h3>
          <dl className="mt-4 space-y-1.5 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex gap-3">
                <dt className="w-20 shrink-0">{h.short}</dt>
                <dd className="text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Deep Institute, Greater Noida. All rights reserved.</p>
          <SmartLink href="/#top" className="inline-flex items-center gap-2 hover:text-white">
            Back to top <ArrowUp className="size-3.5" aria-hidden />
          </SmartLink>
        </div>
      </div>
    </footer>
  )
}
