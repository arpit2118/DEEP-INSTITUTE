import { ArrowRight } from 'lucide-react'
import type { Book } from '../data/books'
import { SmartLink } from './SmartLink'

export function BookCard({ book }: { book: Book }) {
  return (
    <article aria-labelledby={`${book.id}-t`} className="group flex h-full flex-col">
      <div className="relative flex aspect-[4/4.6] items-end justify-center overflow-hidden rounded-xl border border-[#f3e2bf] bg-gradient-to-b from-white to-gold-soft px-6 pt-7 pb-0">
        <div aria-hidden className="absolute inset-x-6 bottom-0 h-3 rounded-t-full bg-navy/10 blur-md" />
        <img
          src={book.cover}
          alt={`Cover of ${book.title} ${book.classLabel}`}
          width={480}
          height={680}
          loading="lazy"
          className="relative w-[72%] rounded-r-[4px] rounded-l-[2px] shadow-book transition-transform duration-500 ease-out group-hover:-translate-y-2"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[0.68rem] font-bold tracking-[0.18em] text-primary uppercase">{book.classLabel}</p>
        <h4 id={`${book.id}-t`} className="mt-1.5 font-display text-xl font-semibold text-navy">
          {book.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-muted">{book.description}</p>
        <SmartLink
          href={`/deep-mathematics#${book.id}`}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 pb-2 -mb-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Learn more<span className="sr-only"> about {book.title} {book.classLabel}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </SmartLink>
      </div>
    </article>
  )
}
