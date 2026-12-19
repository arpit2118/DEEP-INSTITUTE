import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { approach } from '../../data/approach'

export function ApproachSection() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="on-dark section bg-deep relative overflow-hidden outline-none"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading
            id="approach-title"
            tone="dark"
            eyebrow="Our Teaching Approach"
            title="Making Learning Clearer, Stronger and More Meaningful."
          />
          <Reveal className="text-[1.05rem] leading-relaxed text-white/70 lg:pb-2">
            Difficult topics are presented in a simplified, easy form with hand-outs, summarised notes and study materials,
            while tests are conducted in an environment that mirrors school and board examinations.
          </Reveal>
        </div>

        <div className="relative mt-16">
        <div aria-hidden className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 lg:block" />
        <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
          {approach.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 0.08} className="relative flex gap-5 lg:flex-col lg:gap-0 lg:text-center">
              {i < approach.length - 1 && (
                <span aria-hidden className="absolute top-12 bottom-[-2.5rem] left-6 w-px bg-white/15 lg:hidden" />
              )}
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold font-display text-lg font-bold text-navy-900 shadow-glow-gold ring-4 ring-navy lg:mx-auto">
                {i + 1}
              </span>
              <div className="lg:mt-7">
                <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">{s.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{s.title}</h3>
                <ul className="mt-3 space-y-1.5 text-[0.92rem] leading-relaxed text-white/65">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
        </div>

        <p className="mt-16 border-t border-white/10 pt-6 text-sm text-white/50">
          Understand → Learn → Practise → Evaluate → Improve: a summary of the institute’s existing teaching commitments.
        </p>
      </div>
    </section>
  )
}
