import { ArrowUpRight } from 'lucide-react'
import type { ClassProgramme } from '../data/courses'
import { SmartLink } from './SmartLink'
import type { CSSProperties } from 'react'

/** One accent colour per class, so each programme is recognisable at a glance */
const accents: Record<string, string> = {
  'class-7': '#0ea5e9',
  'class-8': '#14b8a6',
  'class-9': '#6366f1',
  'class-10': '#1f4fd1',
  'class-11': '#8b5cf6',
  'class-12': '#f59e0b',
}

export function CourseCard({ programme, wide = false }: { programme: ClassProgramme; wide?: boolean }) {
  const { id, label, numeral, subjects, description } = programme
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      style={{ '--accent': accents[id] ?? '#1f4fd1' } as CSSProperties}
      className="group relative flex h-full scroll-mt-6 flex-col overflow-hidden rounded-xl border border-line bg-white p-6 shadow-card transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_40%,white)] hover:shadow-lift target:border-gold target:ring-2 target:ring-gold/40 sm:p-7"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--accent),color-mix(in_srgb,var(--accent)_45%,white))]" />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-3 right-4 font-display text-[5.5rem] leading-none font-semibold text-[color-mix(in_srgb,var(--accent)_13%,white)] transition-colors duration-300 group-hover:text-[color-mix(in_srgb,var(--accent)_25%,white)]"
      >
        {numeral}
      </span>

      <div className="relative">
        <p className="flex items-center gap-2 text-[0.68rem] font-bold tracking-[0.18em] text-muted uppercase">
          <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden />
          {subjects.length} {subjects.length === 1 ? 'subject' : 'subjects'}
        </p>
        <h4 id={`${id}-title`} className="heading-display mt-2 text-[1.65rem]">
          {label}
        </h4>
        <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{description}</p>
      </div>

      <ul className={`relative mt-6 flex flex-wrap gap-2 ${wide ? 'sm:grid sm:grid-cols-3' : ''}`} aria-label={`${label} subjects`}>
        {subjects.map((s) => (
          <li
            key={s}
            className="rounded-md border border-[color-mix(in_srgb,var(--accent)_22%,white)] bg-[color-mix(in_srgb,var(--accent)_7%,white)] px-3 py-1.5 text-[0.82rem] font-semibold text-navy"
          >
            {s}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-7">
        <SmartLink
          href={`/courses/${id}`}
          className="-my-2.5 inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          View details<span className="sr-only"> for {label}</span>
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </SmartLink>
      </div>
    </article>
  )
}
