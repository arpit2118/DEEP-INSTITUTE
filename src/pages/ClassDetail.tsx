import { useParams } from 'react-router-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { PlannedPage } from '../components/PlannedPage'
import { classes, legacySubjectPages } from '../data/courses'
import NotFound from './NotFound'

export default function ClassDetail() {
  const { classId = '' } = useParams()
  const c = classes.find((x) => x.id === classId)
  if (!c) return <NotFound />
  const links = legacySubjectPages[c.id] ?? {}

  return (
    <PlannedPage
      eyebrow={c.group === 'secondary' ? 'Secondary Education' : 'Senior Secondary Education'}
      title={`${c.label} Coaching`}
      intro={c.description}
      homeSection={c.id}
      planned={['Subject-wise course features', 'Chapter-wise syllabus', 'Tests, study material and doubt-clearing support for this class']}
    >
      <section className="bg-white">
        <div className="container-page py-14">
          <h2 className="text-xl font-semibold text-navy">Subjects offered</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.subjects.map((s) => {
              const l = links[s]
              return (
                <li key={s} className="flex flex-col rounded-xl border border-line p-6">
                  <span className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-mist text-primary">
                      <BookOpen className="size-5" aria-hidden />
                    </span>
                    <span className="text-lg font-semibold text-navy">{s}</span>
                  </span>
                  {l ? (
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {l.label} (current website) <ArrowUpRight className="size-4" aria-hidden />
                      <span className="sr-only">for {c.label} {s}, opens in a new tab</span>
                    </a>
                  ) : (
                    <span className="mt-5 text-sm text-muted">Syllabus details coming soon.</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </PlannedPage>
  )
}
