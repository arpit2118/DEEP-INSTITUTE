import type { ReactNode } from 'react'
import { SmartLink } from './SmartLink'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:translate-y-px'

const variants = {
  primary:
    'bg-gradient-to-r from-primary to-academic text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgb(31_79_209/0.7)]',
  navy: 'bg-navy text-white hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-lift',
  secondary: 'border border-line bg-white text-navy hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-card',
  gold: 'bg-gradient-to-r from-gold-light to-gold text-navy-900 shadow-glow-gold hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgb(240_180_60/0.75)]',
  'outline-light': 'border border-white/25 bg-white/5 text-white hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10',
  link: 'px-0! py-0! text-primary hover:text-primary-dark underline-offset-4 hover:underline',
} as const

const sizes = {
  md: 'px-5 py-3 text-[0.925rem]',
  lg: 'px-6 py-3.5 text-[0.95rem]',
  sm: 'px-4 py-2.5 text-sm',
} as const

type Props = {
  href: string
  children: ReactNode
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  className?: string
  'aria-label'?: string
}

export function Button({ href, children, variant = 'primary', size = 'md', className = '', ...rest }: Props) {
  return (
    <SmartLink href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </SmartLink>
  )
}
