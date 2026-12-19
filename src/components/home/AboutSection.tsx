import { ArrowRight } from 'lucide-react'
import { Button } from '../Button'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { photos } from '../../data/gallery'

const facts = [
  { k: 'Established', v: '2009' },
  { k: 'Classes', v: '7 to 12' },
  { k: 'Campus', v: 'Sector 1, Greater Noida' },
]

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-white outline-none">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-last lg:order-first">
          <div className="relative mr-10 sm:mr-24">
            <img
              src={photos.batch.src}
              alt={photos.batch.alt}
              width={1000}
              height={750}
              loading="lazy"
              className="photo aspect-[4/5] w-full rounded-2xl object-cover object-[40%_60%] shadow-card sm:aspect-[5/6]"
            />
          </div>
          <div className="absolute right-0 -bottom-8 w-[46%] overflow-hidden rounded-xl border-[6px] border-white shadow-lift">
            <img
              src={photos.book.src}
              alt={photos.book.alt}
              width={476}
              height={506}
              loading="lazy"
              className="photo aspect-square w-full object-cover"
            />
          </div>
          <div aria-hidden className="absolute top-8 -left-3 h-24 w-1 rounded-full bg-gold sm:-left-5" />
        </Reveal>

        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About Deep Institute"
            title="Education Built on Dedication and Understanding."
          />
          <Reveal delay={0.05} className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-muted">
            <p>
              Deep Institute was established in 2009 as an educational coaching institute in Greater Noida. Built on hard
              work, devotion and dedication, it has grown into a strong organisation in the field of academic coaching.
            </p>
            <p>
              The institute is dedicated to the continuous evaluation of its own work, so that it can meet the needs of the
              present and the challenges of the future, and to supporting every student through competent, innovative and
              supportive faculty and staff.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-gold pl-5 font-display text-xl leading-snug text-navy italic">
              “We aim to develop a good sense of discipline and moral values along with academic excellence.”
            </blockquote>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line">
              {facts.map((f) => (
                <div key={f.k} className="px-3 py-5 first:pl-0 sm:px-5">
                  <dt className="text-[0.68rem] font-semibold tracking-[0.16em] text-muted uppercase">{f.k}</dt>
                  <dd className="mt-1.5 text-[0.95rem] font-semibold text-navy sm:text-base">{f.v}</dd>
                </div>
              ))}
            </dl>
            <Button href="/about" variant="navy" className="mt-10">
              Discover Our Journey
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
