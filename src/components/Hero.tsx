import { m, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookMarked, CalendarCheck2, GraduationCap, UserRoundCheck } from 'lucide-react'
import { Button } from './Button'
import { SmartLink } from './SmartLink'
import { photos } from '../data/gallery'
import { books } from '../data/books'

const facts = [
  { icon: CalendarCheck2, title: 'Since 2009', text: 'Teaching students in Greater Noida' },
  { icon: GraduationCap, title: 'Classes 7 – 12', text: 'Science and Commerce subjects' },
  { icon: BookMarked, title: 'Own publications', text: 'Deep Mathematics & Deep Science' },
  { icon: UserRoundCheck, title: 'Personal attention', text: 'Small batches, one-to-one doubt sessions' },
]

const fan = [books[2], books[1], books[3]]

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section aria-labelledby="hero-title" className="on-dark bg-hero relative overflow-hidden text-white">
      {/* Fine grid that fades out, for depth */}
      <div
        aria-hidden
        className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]"
      />
      {/* Soft orbit rings behind the photo */}
      <div aria-hidden className="pointer-events-none absolute top-24 -right-40 hidden size-[42rem] rounded-full border border-white/[0.06] lg:block" />
      <div aria-hidden className="pointer-events-none absolute top-48 -right-16 hidden size-[30rem] rounded-full border border-gold/15 lg:block" />

      <div className="container-page relative grid items-center gap-14 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <m.p
            {...rise(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-[0.72rem] font-semibold tracking-[0.18em] text-white/85 uppercase"
          >
            <span className="rounded-full bg-gradient-to-r from-gold-light to-gold px-2.5 py-1 text-[0.65rem] tracking-[0.14em] text-navy-900">
              Est. 2009
            </span>
            Greater Noida
          </m.p>

          <m.h1
            {...rise(0.08)}
            id="hero-title"
            className="mt-7 font-display text-[2.7rem] leading-[1.04] font-semibold tracking-[-0.015em] text-white sm:text-[3.6rem] lg:text-[3.8rem] xl:text-[4.5rem]"
          >
            Where Dedication <br className="hidden sm:block" />
            Meets{' '}
            <span className="text-gradient-gold relative inline-block pr-1 whitespace-nowrap italic">
              Success.
              <svg
                aria-hidden
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-gold/80"
              >
                <path d="M2 10 C 60 2, 150 2, 218 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </m.h1>

          <m.p {...rise(0.16)} className="mt-9 text-lg font-semibold text-white sm:text-xl">
            Building Strong Academic Foundations for a Brighter Future.
          </m.p>

          <m.p {...rise(0.22)} className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-white/70">
            At Deep Institute, we focus on conceptual clarity, personal attention, disciplined learning, and academic
            development to help students move forward with confidence.
          </m.p>

          <m.div {...rise(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#courses" variant="gold" size="lg">
              Explore Our Courses
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Button>
            <Button href="/#enquiry" variant="outline-light" size="lg">
              Enquire for Admission
            </Button>
          </m.div>

          <m.p {...rise(0.38)} className="mt-10 flex items-center gap-3 text-sm text-white/60">
            <span className="h-px w-10 bg-gold" aria-hidden />
            Dedicated to quality education since 2009.
          </m.p>
        </div>

        {/* Visual */}
        <m.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.98 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="relative lg:col-span-6 lg:pl-6 xl:pl-10"
        >
          <div className="relative">
            {/* gold offset frame */}
            <div aria-hidden className="absolute -top-4 -right-4 hidden h-full w-full rounded-2xl border border-gold/50 sm:block" />
            <div aria-hidden className="absolute -inset-6 -z-0 rounded-[2rem] bg-primary/30 blur-3xl" />
            <figure className="relative overflow-hidden rounded-2xl bg-navy shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10">
              <img
                src={photos.session.src}
                alt={photos.session.alt}
                width={1400}
                height={788}
                fetchPriority="high"
                className="photo aspect-[4/3] w-full object-cover object-[45%_50%] lg:aspect-[5/6] xl:aspect-[1/1.05]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy-900/55 via-transparent to-navy-900/75" />
              <figcaption className="absolute right-5 bottom-5 left-5 hidden text-sm font-medium text-white/90 sm:block lg:right-auto lg:left-6 lg:max-w-[14rem]">
                A Deep Institute classroom, Sector 1, Greater Noida
              </figcaption>
            </figure>

            {/* Established badge */}
            <div className="absolute -top-5 left-5 flex items-center gap-3 rounded-xl bg-gradient-to-r from-gold-light to-gold px-4 py-3 text-navy-900 shadow-glow-gold sm:left-auto sm:right-8">
              <span className="font-display text-2xl leading-none font-bold">2009</span>
              <span className="text-[0.7rem] leading-tight font-semibold tracking-wide text-navy-900/80 uppercase">
                Year
                <br />
                established
              </span>
            </div>

            {/* Publications card */}
            <SmartLink
              href="/#publications"
              className="group relative mx-4 -mt-14 flex items-center gap-4 rounded-xl border border-line bg-white p-4 pr-5 shadow-lift transition-shadow hover:-translate-y-0.5 sm:absolute sm:mx-0 sm:mt-0 sm:-bottom-10 sm:-left-6 sm:w-[20rem] lg:-left-10"
            >
              <span className="relative block h-[4.6rem] w-[5.4rem] shrink-0" aria-hidden>
                {fan.map((b, i) => (
                  <img
                    key={b.id}
                    src={b.cover}
                    alt=""
                    width={48}
                    height={68}
                    className="absolute top-0 h-[4.4rem] w-auto rounded-[3px] shadow-book transition-transform duration-300"
                    style={{
                      left: `${i * 1.05}rem`,
                      transform: `rotate(${(i - 1) * 7}deg)`,
                      zIndex: i === 1 ? 3 : 1,
                    }}
                  />
                ))}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.68rem] font-semibold tracking-[0.16em] text-gold-ink uppercase">
                  Our own publications
                </span>
                <span className="mt-1 block text-[0.95rem] leading-snug font-semibold text-navy">
                  Deep Mathematics &amp; Deep Science
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  View the series
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </SmartLink>
          </div>
        </m.div>
      </div>

      {/* Facts strip */}
      <div className="container-page relative pb-16 lg:pb-20">
        <ul className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className={`flex items-start gap-4 p-6 ${i > 0 ? 'border-t border-line sm:border-t-0' : ''} ${
                i % 2 === 1 ? 'sm:border-l' : ''
              } ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-white/10 transition-colors hover:bg-white/[0.04]`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-gold-light to-gold text-navy-900">
                <Icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block font-semibold text-white">{title}</span>
                <span className="mt-0.5 block text-sm leading-snug text-white/60">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
