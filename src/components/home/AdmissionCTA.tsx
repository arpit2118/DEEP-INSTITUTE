import { ArrowRight, Check, Phone } from 'lucide-react'
import { Button } from '../Button'
import { Reveal } from '../Reveal'
import { site } from '../../data/site'

const points = ['Trial classes can be arranged before joining', 'Classes 7 to 12 · Science and Commerce subjects', `Open ${site.hours[0].short} ${site.hours[0].time}`]

export function AdmissionCTA() {
  return (
    <section aria-labelledby="cta-title" className="bg-white pb-20 md:pb-28">
      <div className="container-page">
        <Reveal className="on-dark relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary-dark to-navy px-6 py-14 shadow-[0_40px_80px_-40px_rgb(31_79_209/0.8)] sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden className="grid-lines-dark absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent)]" />
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full bg-gold/20 blur-3xl" />
          <div aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full border border-gold/20" />
          <div aria-hidden className="absolute -top-12 -right-12 size-56 rounded-full border border-gold/30" />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-gold!">Admissions</p>
              <h2 id="cta-title" className="mt-4 font-display text-[2rem] leading-tight font-semibold text-white sm:text-[2.6rem]">
                Take the Next Step Towards Better Learning.
              </h2>
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/80">
                Connect with Deep Institute to explore academic programmes, understand the learning approach, and enquire
                about admissions.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/#enquiry" variant="gold" size="lg">
                  Enquire Now <ArrowRight className="size-4" aria-hidden />
                </Button>
                <Button href={site.mobile.href} variant="outline-light" size="lg">
                  <Phone className="size-4" aria-hidden /> Call the Institute
                </Button>
              </div>
            </div>
            <ul className="space-y-4 border-t border-white/10 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/80">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold text-navy-900">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
