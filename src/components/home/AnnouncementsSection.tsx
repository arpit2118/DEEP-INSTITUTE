import { BellRing, CalendarDays, Phone } from 'lucide-react'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { announcementCategories, announcements } from '../../data/announcements'
import { site } from '../../data/site'

const fmt = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export function AnnouncementsSection() {
  return (
    <section id="updates" aria-labelledby="updates-title" className="section bg-tint outline-none">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <SectionHeading
            id="updates-title"
            eyebrow="Notice Board"
            title="Latest Updates from Deep Institute."
            description="Admission announcements, examination updates, holiday notices and important academic dates."
          />
        </div>

        <Reveal className="rounded-2xl border border-line bg-white shadow-card">
          {announcements.length > 0 ? (
            <ul className="divide-y divide-line">
              {announcements.map((a) => (
                <li key={a.title + a.date} className="flex gap-5 p-6">
                  <time dateTime={a.date} className="w-24 shrink-0 text-sm font-semibold text-navy">
                    {fmt(a.date)}
                  </time>
                  <div>
                    <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-gold-ink uppercase">{a.category}</p>
                    <h3 className="mt-1 font-semibold text-navy">{a.title}</h3>
                    {a.body && <p className="mt-1.5 text-sm text-muted">{a.body}</p>}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-7 sm:p-10">
              <div className="flex items-start gap-5">
                <span className="icon-tile grid size-12 shrink-0 place-items-center rounded-full">
                  <BellRing className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy">No current announcements</h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    New notices will be published here as soon as they are announced. For the latest information on
                    admissions and batches, please contact the institute.
                  </p>
                  <a
                    href={site.mobile.href}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    <Phone className="size-4" aria-hidden /> Call {site.mobile.display}
                  </a>
                </div>
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                  <CalendarDays className="size-4" aria-hidden /> What you will find here
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {announcementCategories.map((c) => (
                    <li key={c} className="rounded-full border border-line bg-canvas px-3.5 py-1.5 text-sm text-navy">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
