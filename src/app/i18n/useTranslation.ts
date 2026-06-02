import { useContext } from 'react'
import { TranslationContext } from './TranslationContext'

export function useTranslation(): { t: (key: string) => string } {
  const ctx = useContext(TranslationContext)
  if (!ctx) throw new Error('useTranslation must be used within TranslationProvider')
  return ctx
}
