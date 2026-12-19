import type { Member } from '../data/faculty'

const initials = (name: string) =>
  name
    .replace(/^CA\s+/, '')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

export function FacultyCard({ member }: { member: Member }) {
  return (
    <article className="group flex h-full gap-5 min-[420px]:flex-col min-[420px]:gap-0">
      <div className="relative aspect-[4/4.6] w-28 shrink-0 self-start overflow-hidden rounded-xl bg-mist min-[420px]:w-full min-[420px]:self-stretch">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`Portrait of ${member.name}, ${member.role}`}
            width={350}
            height={350}
            loading="lazy"
            className="photo size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="bg-deep flex size-full flex-col items-center justify-center text-center">
            <span className="font-display text-3xl font-semibold text-gold min-[420px]:text-5xl" aria-hidden>
              {initials(member.name)}
            </span>
            <span className="mt-4 hidden rounded-full border border-white/20 px-3 py-1 text-[0.68rem] font-medium tracking-wide text-white/70 min-[420px]:block">
              Photograph to be supplied
            </span>
          </div>
        )}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-gradient-to-r from-primary via-academic to-gold transition-transform duration-500 group-hover:scale-x-100" />
      </div>
      <div className="min-w-0 min-[420px]:pt-5">
        <h3 className="font-display text-xl font-semibold text-navy">{member.name}</h3>
        <p className="mt-1 text-[0.72rem] font-bold tracking-[0.16em] text-primary uppercase">{member.role}</p>
        {member.quote && (
          <blockquote className="mt-3 border-l-2 border-line pl-3 text-sm leading-relaxed text-muted italic">
            “{member.quote}”
          </blockquote>
        )}
      </div>
    </article>
  )
}
