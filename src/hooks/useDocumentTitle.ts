import { useEffect } from 'react'
import { ui } from '../data/ui'

export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} · ${ui.siteTitle}` : ui.siteTitle
  }, [title])
}
