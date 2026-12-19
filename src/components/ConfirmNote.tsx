import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Marks content that the institute still needs to confirm. Visible during the concept
 * review; hide all notes at once with VITE_SHOW_REVIEW_NOTES=false.
 */
export const showReviewNotes = import.meta.env.VITE_SHOW_REVIEW_NOTES !== 'false'

export function ConfirmNote({ children, tone = 'light', className = '' }: { children: ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  if (!showReviewNotes) return null
  return (
    <p
      className={`inline-flex items-start gap-2 rounded-lg border border-dashed px-3 py-2 text-xs leading-relaxed ${
        tone === 'dark' ? 'border-white/25 text-white/65' : 'border-gold/70 bg-gold-soft/40 text-[#6b4c12]'
      } ${className}`}
    >
      <Info className="mt-px size-3.5 shrink-0" aria-hidden />
      <span>
        <span className="font-semibold">To be confirmed by the institute: </span>
        {children}
      </span>
    </p>
  )
}
