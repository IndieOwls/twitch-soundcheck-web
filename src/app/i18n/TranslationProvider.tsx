import type { ReactNode } from 'react'
import EN from './en'
import { TranslationContext } from './TranslationContext'

/**
 * Provides English translations bundled directly into the JS bundle.
 *
 * English is the default locale — bundling it eliminates a network
 * round-trip on every page load so text renders on first paint.
 */
export function TranslationProvider({ children }: { children: ReactNode }) {
  const t = (key: string) => EN[key] ?? key

  return <TranslationContext.Provider value={{ t }}>{children}</TranslationContext.Provider>
}
