import { useEffect } from 'react'

export const HOME_TITLE = 'Deep Institute Greater Noida | Coaching Classes for Classes 7–12'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Deep Institute Greater Noida` : HOME_TITLE
  }, [title])
}
