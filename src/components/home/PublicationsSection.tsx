import { ArrowRight, BookOpen } from 'lucide-react'
import { BookCard } from '../BookCard'
import { Button } from '../Button'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { books } from '../../data/books'

export function PublicationsSection() {
  const maths = books.filter((b) => b.series === 'Deep Mathematics')
  const science = books.filter((b) => b.series === 'Deep Science')

  return (
    <section id="publications" aria-labelledby="pub-title" className="section bg-cream outline-none">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SectionHeading
            id="pub-title"
            eyebrow="Deep Mathematics & Deep Science"
            title="Learning Beyond the Classroom."
            description="Explore educational publications developed under the Deep Mathematics and Deep Science series."
          />
          <Reveal className="flex items-center gap-4 rounded-xl border border-line bg-white p-5 lg:justify-self-end">
            <span className="icon-tile grid size-11 shrink-0 place-items-center rounded-lg">
              <BookOpen className="size-5" aria-hidden />
            </span>
            <p className="text-sm leading-snug text-muted">
              <span className="block font-display text-base text-navy">Seven titles</span>
              Mathematics and Science, Classes IX to XII.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          <Reveal className="flex items-baseline justify-between border-b border-line pb-4">
            <h3 className="text-xl font-semibold text-navy">Deep Mathematics</h3>
            <span className="text-sm text-muted">Classes IX – XII · 5 titles</span>
          </Reveal>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
            {maths.map((b, i) => (
              <Reveal as="li" key={b.id} delay={i * 0.05}>
                <BookCard book={b} />
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-20">
          <Reveal className="flex items-baseline justify-between border-b border-line pb-4">
            <h3 className="text-xl font-semibold text-navy">Deep Science</h3>
            <span className="text-sm text-muted">Classes IX – X · 2 titles</span>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
            <ul className="contents">
              {science.map((b, i) => (
                <Reveal as="li" key={b.id} delay={i * 0.05}>
                  <BookCard book={b} />
                </Reveal>
              ))}
            </ul>
            <Reveal className="col-span-2 md:col-span-3">
              <div className="on-dark bg-deep flex h-full flex-col justify-between rounded-xl p-7 text-white sm:p-9">
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase">About the series</p>
                  <p className="mt-4 font-display text-2xl leading-snug lg:text-[1.75rem]">
                    Practice-focused books built around CBSE board examinations, NCERT and Exemplar questions.
                  </p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-white/65">
                    For details about any title, including how to get a copy, please contact the institute.
                  </p>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href="/#enquiry" variant="gold">
                    Enquire about the books
                  </Button>
                  <Button href="/deep-mathematics" variant="outline-light">
                    Explore the series <ArrowRight className="size-4" aria-hidden />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
