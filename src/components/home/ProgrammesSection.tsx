import { Sparkles } from 'lucide-react'
import { CourseCard } from '../CourseCard'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { SmartLink } from '../SmartLink'
import { classes, programmeGroups, supplementaryProgrammes } from '../../data/courses'

export function ProgrammesSection() {
  return (
    <section id="courses" aria-labelledby="courses-title" className="section bg-tint outline-none">
      <div className="container-page">
        <SectionHeading
          id="courses-title"
          eyebrow="Academic Programmes"
          title="Learning Programmes Designed for Every Stage."
          description="Structured academic support for students across school classes, with a focus on subject understanding and examination preparation."
        />

        <div className="mt-16 space-y-16">
          {programmeGroups.map((g, gi) => {
            const list = classes.filter((c) => c.group === g.id)
            return (
              <div key={g.id}>
                <Reveal className="flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-display text-sm text-primary italic">Group {gi === 0 ? 'A' : 'B'} · {g.range}</p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight text-navy">{g.title}</h3>
                  </div>
                  <p className="max-w-md text-[0.95rem] text-muted md:text-right">{g.summary}</p>
                </Reveal>
                <ul className={`mt-8 grid gap-5 sm:grid-cols-2 ${list.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'}`}>
                  {list.map((c, i) => (
                    <Reveal as="li" key={c.id} delay={i * 0.05}>
                      <CourseCard programme={c} wide={g.id === 'senior'} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <Reveal className="mt-14 flex flex-col gap-5 rounded-xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-gold-light to-gold text-navy-900">
              <Sparkles className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-semibold text-navy">Supplementary preparation</h3>
              <p className="mt-1 text-[0.95rem] text-muted">
                {supplementaryProgrammes.join(' · ')}. Please enquire about current availability.
              </p>
            </div>
          </div>
          <SmartLink
            href="/#enquiry"
            className="shrink-0 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Ask about availability
          </SmartLink>
        </Reveal>
      </div>
    </section>
  )
}
