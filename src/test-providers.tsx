import type { ReactNode } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { TranslationProvider } from './app/i18n'
import { ThemeModeProvider } from './app/theme/ThemeModeProvider'

export function TestProviders({ children }: { children: ReactNode }) {
  return (
    <HelmetProvider>
      <ThemeModeProvider>
        <TranslationProvider>{children}</TranslationProvider>
      </ThemeModeProvider>
    </HelmetProvider>
  )
}
