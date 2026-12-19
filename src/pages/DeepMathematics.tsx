import { PlannedPage } from '../components/PlannedPage'
import { books } from '../data/books'

export default function DeepMathematics() {
  return (
    <PlannedPage
      eyebrow="Publications"
      title="Deep Mathematics & Deep Science"
      intro="The institute’s own publication series for Classes IX to XII."
      homeSection="publications"
      legacyPath="/deep-mathematics/"
      planned={['Detailed information for each title', 'Contents and chapter coverage', 'How to obtain a copy (after confirmation)']}
    >
      <section className="bg-white">
        <ul className="container-page grid gap-x-6 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((b) => (
            <li key={b.id} id={b.id} className="scroll-mt-6">
              <img src={b.cover} alt={`Cover of ${b.title} ${b.classLabel}`} loading="lazy" className="w-40 rounded shadow-book" />
              <h2 className="mt-5 font-display text-xl font-semibold text-navy">{b.title}</h2>
              <p className="text-sm font-semibold text-gold-ink">{b.classLabel}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </PlannedPage>
  )
}
