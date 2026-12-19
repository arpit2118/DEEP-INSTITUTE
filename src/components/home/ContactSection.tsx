import { Clock, Mail, MapPin, Navigation, Phone, Smartphone } from 'lucide-react'
import { EnquiryForm } from '../EnquiryForm'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { maps, site } from '../../data/site'
import { enquiryMode } from '../../lib/enquiry'

export function ContactSection() {
  const rows = [
    { icon: Phone, label: 'Phone', value: site.phone.display, href: site.phone.href },
    { icon: Smartphone, label: 'Mobile', value: site.mobile.display, href: site.mobile.href },
    { icon: Mail, label: 'Email', value: site.email.display, href: site.email.href },
  ]
  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-tint outline-none">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact & Location"
            title="Visit or Contact Deep Institute."
            description="Speak with the team about classes, subjects and admissions, or visit the institute during study hours."
          />

          <Reveal delay={0.05} className="mt-10 overflow-hidden rounded-xl border border-line bg-white">
            <div className="flex items-start gap-4 p-6">
              <span className="icon-tile grid size-11 shrink-0 place-items-center rounded-lg">
                <MapPin className="size-5" aria-hidden />
              </span>
              <address className="not-italic">
                <span className="block font-semibold text-navy">Deep Institute</span>
                <span className="mt-1 block leading-relaxed text-muted">
                  {site.address.line1}, {site.address.line2},
                  <br />
                  {site.address.city}, {site.address.state} {site.address.pin}
                </span>
              </address>
            </div>
            <div className="grid grid-cols-2 border-t border-line">
              <a
                href={maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-mist"
              >
                <Navigation className="size-4" aria-hidden /> Get directions
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
              <a
                href={maps.view}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-l border-line px-4 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-mist"
              >
                <MapPin className="size-4" aria-hidden /> View on map
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-6 divide-y divide-line rounded-xl border border-line bg-white">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-mist/60">
                    <Icon className="size-5 shrink-0 text-primary" aria-hidden />
                    <span className="sr-only text-sm text-muted sm:not-sr-only sm:w-16 sm:shrink-0">{label}</span>
                    <span className="min-w-0 font-semibold [overflow-wrap:anywhere] text-navy group-hover:text-primary">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-6 rounded-xl border border-line bg-white p-6">
            <p className="flex items-center gap-2 font-semibold text-navy">
              <Clock className="size-5 text-primary" aria-hidden /> Study Hours
            </p>
            <dl className="mt-4 space-y-2.5 text-[0.95rem]">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-dashed border-line pb-2.5 last:border-0 last:pb-0">
                  <dt className="text-muted">{h.days}</dt>
                  <dd className="font-semibold text-navy tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div id="enquiry" tabIndex={-1} className="scroll-mt-6 rounded-2xl border border-line bg-white p-6 shadow-lift outline-none sm:p-10">
            <p className="eyebrow">Admission Enquiry</p>
            <h3 className="mt-3 font-display text-[1.75rem] leading-tight font-semibold text-navy">
              Send us your enquiry
            </h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">
              {enquiryMode === 'disabled'
                ? 'Share a few details and choose how to send them to the institute.'
                : 'Share a few details and the institute will get in touch with you.'}
            </p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
