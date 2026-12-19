import mark from '../assets/images/brand/deep-mark.png'
import { SmartLink } from './SmartLink'

export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <SmartLink href="/#top" className={`flex items-center gap-3 ${className}`} aria-label="Deep Institute — home">
      <span className={`shrink-0 ${tone === 'light' ? 'rounded-lg bg-white p-1' : ''}`}>
        <img src={mark} alt="" width={44} height={44} className={tone === 'light' ? 'size-9' : 'size-10 sm:size-11'} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.3rem] font-bold tracking-[0.02em] ${tone === 'light' ? 'text-white' : 'text-navy'}`}>
          DEEP
        </span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.34em] ${tone === 'light' ? 'text-gold' : 'text-gold-ink'}`}>
          INSTITUTE
        </span>
      </span>
    </SmartLink>
  )
}
