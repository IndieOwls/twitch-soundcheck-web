import { useEffect } from 'react'

const BASE_TITLE = 'Twitch Soundcheck'

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} — ${BASE_TITLE}`
  }, [title])
}
