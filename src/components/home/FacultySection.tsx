import { ArrowRight } from 'lucide-react'
import { Button } from '../Button'
import { FacultyCard } from '../FacultyCard'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { faculty } from '../../data/faculty'

export function FacultySection() {
  return (
    <section id="faculty" aria-labelledby="faculty-title" className="section bg-white outline-none">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="faculty-title"
            eyebrow="Our Team"
            title="Meet the People Behind the Learning."
            description="The team that guides Deep Institute’s students, classrooms and day-to-day learning."
          />
          <Reveal className="shrink-0">
            <Button href="/faculty" variant="secondary">
              Meet Our Team <ArrowRight className="size-4" aria-hidden />
            </Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-8 min-[420px]:grid-cols-2 min-[420px]:gap-y-12 md:grid-cols-3 xl:grid-cols-5">
          {faculty.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.06}>
              <FacultyCard member={m} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
