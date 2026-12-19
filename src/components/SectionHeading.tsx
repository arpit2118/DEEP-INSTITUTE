import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'light', id, className = '' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <p className={`eyebrow ${tone === 'dark' ? 'text-gold!' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`heading-display mt-4 text-[2rem] leading-[1.12] sm:text-[2.5rem] lg:text-[2.75rem] ${tone === 'dark' ? 'text-white!' : ''}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-[1.05rem] leading-relaxed ${tone === 'dark' ? 'text-white/70' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
