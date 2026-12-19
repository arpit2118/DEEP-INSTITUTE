import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { TestimonialCarousel } from '../TestimonialCarousel'
import { testimonials } from '../../data/testimonials'
import { photos } from '../../data/gallery'

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="on-dark section bg-deep relative overflow-hidden outline-none"
    >
      <div className="container-page relative grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div>
          <SectionHeading
            id="testimonials-title"
            tone="dark"
            eyebrow="Student Voices"
            title="Experiences That Speak for Themselves."
            description="In their own words: what students have shared about learning at Deep Institute."
          />
          <Reveal delay={0.1} className="mt-10 hidden overflow-hidden rounded-xl lg:block">
            <img
              src={photos.together.src}
              alt={photos.together.alt}
              width={1000}
              height={750}
              loading="lazy"
              className="photo aspect-[4/3] w-full object-cover opacity-90"
            />
          </Reveal>
        </div>
        <Reveal delay={0.05} className="lg:pt-4">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  )
}
