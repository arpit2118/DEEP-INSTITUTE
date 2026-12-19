import { ArrowRight } from 'lucide-react'
import { Button } from '../Button'
import { ConfirmNote } from '../ConfirmNote'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { results } from '../../data/results'

export function ResultsSection() {
  return (
    <section id="results" aria-labelledby="results-title" className="section bg-tint overflow-hidden outline-none">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="results-title"
            eyebrow="Results"
            title="Celebrating Student Achievements."
            description="Recognising students whose hard work and consistency have been reflected in their results."
          />
          <Reveal className="shrink-0">
            <Button href="/results" variant="navy">
              Explore Student Results <ArrowRight className="size-4" aria-hidden />
            </Button>
          </Reveal>
        </div>

        <ul
          aria-label="Student results"
          className="scrollbar-none -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-6"
        >
          {results.map((r, i) => (
            <Reveal as="li" key={r.name} delay={(i % 6) * 0.04} className="w-[44%] shrink-0 snap-start min-[480px]:w-[30%] sm:w-auto">
              <article className="group h-full overflow-hidden rounded-xl border border-line bg-white shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <img
                    src={r.photo}
                    alt={`Photograph of ${r.name}`}
                    width={300}
                    height={375}
                    loading="lazy"
                    className="photo size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-3 right-3 rounded-md bg-gradient-to-r from-gold-light to-gold px-2.5 py-1 font-display text-lg leading-none font-bold text-navy-900 shadow-glow-gold">
                    {r.score}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-[0.95rem] leading-snug font-semibold text-navy">{r.name}</h3>
                  <p className="mt-1 text-xs leading-snug text-muted">{r.school}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted sm:hidden" aria-hidden>
          Swipe to see more →
        </p>

        <ConfirmNote className="mt-8">
          These results are reproduced from the existing website’s Results page. Please confirm the examination year,
          class and subject for each result, and reconfirm consent to publish student photographs.
        </ConfirmNote>
      </div>
    </section>
  )
}
