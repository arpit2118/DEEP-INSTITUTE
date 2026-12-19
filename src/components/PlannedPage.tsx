import type { ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight, Construction, Phone } from 'lucide-react'
import { Button } from './Button'
import { site } from '../data/site'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Props = {
  title: string
  eyebrow: string
  intro: string
  planned: string[]
  legacyPath?: string
  homeSection?: string
  children?: ReactNode
}

/**
 * Temporary destination for pages scheduled for Phase 2. It states plainly that the
 * full page is coming, and offers working alternatives (homepage section, current site, contact).
 */
export function PlannedPage({ title, eyebrow, intro, planned, legacyPath, homeSection, children }: Props) {
  useDocumentTitle(title)
  return (
    <>
      <section className="border-b border-line bg-canvas">
        <div className="container-page py-16 sm:py-20">
          <Button href={homeSection ? `/#${homeSection}` : '/'} variant="link" className="text-sm">
            <ArrowLeft className="size-4" aria-hidden /> Back to the homepage
          </Button>
          <p className="eyebrow mt-8">{eyebrow}</p>
          <h1 className="heading-display mt-4 text-[2.4rem] leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        </div>
      </section>

      {children}

      <section className="bg-white">
        <div className="container-page grid gap-8 py-16 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-xl border border-dashed border-gold/70 bg-gold-soft/30 p-6 sm:p-8">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#6b4c12]">
              <Construction className="size-4" aria-hidden /> Full page planned for the next phase of the redesign
            </p>
            <p className="mt-4 text-sm font-semibold text-navy">This page will include:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem] text-muted marker:text-gold">
              {planned.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {legacyPath && (
              <a
                href={`${site.legacySiteUrl}${legacyPath}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                View this page on the current website <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="rounded-xl bg-navy p-6 text-white sm:p-8 on-dark">
            <p className="font-display text-2xl">Have a question now?</p>
            <p className="mt-2 text-white/70">Speak with the team during study hours or send an enquiry.</p>
            <div className="mt-6 flex flex-col gap-3">
              <Button href="/#enquiry" variant="gold">Enquire Now</Button>
              <Button href={site.mobile.href} variant="outline-light">
                <Phone className="size-4" aria-hidden /> Call {site.mobile.display}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
