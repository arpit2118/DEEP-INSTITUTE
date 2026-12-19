import { PlannedPage } from '../components/PlannedPage'
import { SmartLink } from '../components/SmartLink'
import { classes } from '../data/courses'

export default function Courses() {
  return (
    <PlannedPage
      eyebrow="Courses"
      title="Learning Programmes"
      intro="Subject coaching for Classes 7 to 12. Choose a class to see its subjects."
      homeSection="courses"
      legacyPath="/courses/"
      planned={['Detailed class and subject pages', 'Syllabus overviews', 'Supplementary programme information']}
    >
      <section className="bg-white">
        <ul className="container-page grid gap-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((c) => (
            <li key={c.id}>
              <SmartLink href={`/courses/${c.id}`} className="block rounded-xl border border-line p-6 hover:border-primary/40 hover:bg-canvas">
                <span className="font-display text-xl font-semibold text-navy">{c.label}</span>
                <span className="mt-1 block text-sm text-muted">{c.subjects.join(' · ')}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>
    </PlannedPage>
  )
}
