import { i18n } from '@lingui/core'
import { I18nProvider } from '@lingui/react'
import { useEffect, useState, type ReactNode } from 'react'

/* ── Supported locales ───────────────────────────────────────── */

const DEV = import.meta.env.DEV
const SUPPORTED = DEV ? (['en', 'ud'] as const) : (['en'] as const)

/* ── Lazy-loaded catalog map ──────────────────────────────────── */
/* Vite statically analyzes these for code-splitting.             */

const catalogs: Record<string, () => Promise<any>> = {
  en: () => import('./locales/en.po'),
  ...(DEV && { ud: () => import('./locales/ud.po') }),
}

/* ── Helpers ──────────────────────────────────────────────────── */

function isSupported(locale: string): boolean {
  return (SUPPORTED as readonly string[]).includes(locale)
}

async function activateLocale(locale: string) {
  const { messages } = await catalogs[locale]()
  i18n.load(locale, messages)
  i18n.activate(locale)
}

/** Pick the best supported locale from an ordered list of candidates. */
function pickLocale(...candidates: (string | undefined | null)[]): string {
  for (const c of candidates) {
    if (c && isSupported(c)) return c
    // Also check just the language subtag (e.g. "en-US" → "en")
    const tag = c?.split('-')[0]
    if (tag && isSupported(tag)) return tag
  }
  return 'en'
}

/* ── Provider ─────────────────────────────────────────────────── */

export function I18nAppProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false)

  // Initial locale detection (browser → env → en)
  useEffect(() => {
    const locale = pickLocale(navigator.language, import.meta.env.VITE_LOCALE)
    activateLocale(locale).then(() => setLoaded(true))
  }, [])

  if (!loaded) return null

  return <I18nProvider i18n={i18n}>{children}</I18nProvider>
}
