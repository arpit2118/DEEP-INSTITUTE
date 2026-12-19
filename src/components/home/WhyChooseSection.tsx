import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { reasons } from '../../data/reasons'

export function WhyChooseSection() {
  return (
    <section id="why" aria-labelledby="why-title" className="section bg-white outline-none">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="why-title"
            eyebrow="Why Choose Deep Institute"
            title="Twelve Reasons Families Choose to Learn With Us."
          />
          <Reveal className="max-w-sm text-[1.02rem] leading-relaxed text-muted lg:pb-2">
            The commitments Deep Institute has made to its students and their parents, from curriculum to communication.
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group relative flex gap-4 bg-white p-5 transition-colors duration-300 hover:bg-mist/60 sm:block sm:p-7">
              <div className="flex shrink-0 items-start justify-between">
                <span className="icon-tile grid size-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="hidden font-display text-lg text-gold-ink/70 tabular-nums sm:inline" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-navy sm:mt-6">{title}</h3>
                <p className="mt-1 text-[0.92rem] leading-relaxed text-muted sm:mt-2">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
