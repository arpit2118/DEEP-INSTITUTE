import { Mail, Phone } from 'lucide-react'
import { FAQAccordion } from '../FAQAccordion'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { faqs } from '../../data/faqs'
import { site } from '../../data/site'

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-white outline-none">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Frequently Asked Questions."
            description="Answers to common questions from parents and students."
          />
          <Reveal delay={0.1} className="mt-10 rounded-xl border border-line bg-canvas p-6">
            <p className="font-semibold text-navy">Still have a question?</p>
            <p className="mt-1.5 text-sm text-muted">The team is available during study hours.</p>
            <div className="mt-5 space-y-3 text-sm">
              <a href={site.mobile.href} className="flex items-center gap-3 font-semibold text-navy hover:text-primary">
                <Phone className="size-4 text-primary" aria-hidden /> {site.mobile.display}
              </a>
              <a href={site.email.href} className="flex items-center gap-3 font-semibold break-all text-navy hover:text-primary">
                <Mail className="size-4 shrink-0 text-primary" aria-hidden /> {site.email.display}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.05}>
          <FAQAccordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
