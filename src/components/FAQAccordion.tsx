import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

type Item = { q: string; a: string }

export function FAQAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))
  const base = useId()
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const btn = `${base}-b${i}`
        const panel = `${base}-p${i}`
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => toggle(i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
              >
                <span className={`text-[1.02rem] font-semibold transition-colors sm:text-lg ${isOpen ? 'text-primary' : 'text-navy group-hover:text-primary'}`}>
                  {item.q}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    isOpen ? 'rotate-45 border-primary bg-primary text-white' : 'border-line text-navy group-hover:border-primary/40'
                  }`}
                  aria-hidden
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={btn}
              hidden={!isOpen}
              className="pr-14 pb-6 text-[0.98rem] leading-relaxed text-muted"
            >
              {item.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
