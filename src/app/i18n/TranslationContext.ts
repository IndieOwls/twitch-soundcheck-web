import { createContext } from 'react'

export interface TranslationContextValue {
  t: (key: string) => string
}

export const TranslationContext = createContext<TranslationContextValue | null>(null)
