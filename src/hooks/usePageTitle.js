import { useEffect } from 'react'

// TODO: Replace with the real business name before launch
const SITE = 'Ridge & Grain Woodworks'

export default function usePageTitle(page) {
  useEffect(() => {
    document.title = page ? `${page} — ${SITE}` : SITE
    return () => { document.title = SITE }
  }, [page])
}
