import { ArrowRight } from 'lucide-react'
import { Button } from '../Button'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { galleryGrid } from '../../data/gallery'

export function GallerySection() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-white outline-none">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-title"
            eyebrow="Gallery & Infrastructure"
            title="A Learning Environment That Inspires."
            description="Classrooms with CCTV monitoring during tests and examinations, a library of reference books, and a close-knit student community."
          />
          <Reveal className="shrink-0">
            <Button href="/gallery" variant="secondary">
              Explore Our Gallery <ArrowRight className="size-4" aria-hidden />
            </Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {galleryGrid.map((p, i) => (
            <Reveal
              as="li"
              key={p.caption}
              delay={i * 0.05}
              className={`group relative overflow-hidden rounded-xl bg-mist ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <figure className="size-full">
                <img
                  src={p.src}
                  alt={p.alt}
                  width={1000}
                  height={750}
                  loading="lazy"
                  className="photo size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                  {p.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {[
            ['Monitored classrooms', 'All-time CCTV monitoring during tests and examinations.'],
            ['Books & stationery', 'Reference books from publishers and authors such as Pradeep’s, H.C. Verma, R.D. Sharma and R.S. Agarwal, issued as required.'],
            ['Papers & study material', 'Regular tests, backed by a large collection of question papers from different schools.'],
          ].map(([t, d]) => (
            <div key={t} className="bg-white p-6">
              <h3 className="font-semibold text-navy">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
