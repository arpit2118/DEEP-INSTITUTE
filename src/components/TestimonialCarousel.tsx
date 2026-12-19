import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import type { Testimonial } from '../data/testimonials'

const initials = (n: string) =>
  n
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

/** Manual (no autoplay) carousel: buttons, dots, arrow keys and swipe. */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const reduce = useReducedMotion()
  const startX = useRef<number | null>(null)
  const count = items.length

  const go = useCallback(
    (next: number, d: number) => setState([(next + count) % count, d]),
    [count],
  )
  const prev = () => go(index - 1, -1)
  const next = () => go(index + 1, 1)

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    }
  }
  const onDown = (e: PointerEvent) => {
    startX.current = e.clientX
  }
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 45) {
      if (dx < 0) next()
      else prev()
    }
  }

  const t = items[index]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Student testimonials"
      onKeyDown={onKey}
      className="relative"
    >
      <div
        className="relative min-h-[17rem] touch-pan-y sm:min-h-[15rem]"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (startX.current = null)}
      >
        <Quote className="size-12 text-gold/80" aria-hidden strokeWidth={1.25} />
        <div aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <m.figure
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              custom={dir}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -28 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <blockquote className="font-display text-[1.6rem] leading-[1.35] text-white sm:text-[2rem] lg:text-[2.3rem]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span
                  aria-hidden
                  className="grid size-12 place-items-center rounded-full border border-gold/50 bg-white/5 font-semibold text-gold"
                >
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block font-semibold text-white">{t.name}</span>
                  <span className="block text-sm text-white/60">{t.role}, Deep Institute</span>
                </span>
              </figcaption>
            </m.figure>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/10 pt-6">
        <div className="flex items-center gap-2" role="group" aria-label="Choose a testimonial">
          {items.map((it, i) => (
            <button
              key={it.name}
              type="button"
              onClick={() => go(i, i > index ? 1 : -1)}
              aria-label={`Show testimonial ${i + 1} of ${count}: ${it.name}`}
              aria-current={i === index ? 'true' : undefined}
              className="grid h-11 w-8 place-items-center"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-gold' : 'w-4 bg-white/25 hover:bg-white/50'
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="mr-2 font-display text-sm text-white/60 tabular-nums" aria-hidden>
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
