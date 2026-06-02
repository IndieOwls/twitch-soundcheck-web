import type { ReactNode } from 'react'
import { useTranslation } from './useTranslation'

interface TProps {
  /** Translation key (e.g. "home.hero.title"). */
  k: string
  /** Optional interpolation variables. Use {name} in the translation value. */
  vars?: Record<string, string | number>
}

/**
 * Renders the translated string for key `k`.
 * Falls back to the key itself if no translation exists.
 *
 * Supports interpolation:
 *   Translation value: "Hello {name}!"
 *   Usage: <T k="greeting" vars={{ name: "World" }} />
 *   Renders: Hello World!
 */
export function T({ k, vars }: TProps): ReactNode {
  const { t } = useTranslation()
  let text = t(k)

  if (vars) {
    for (const [key, value] of Object.entries(vars)) {
      text = text.replace(`{${key}}`, String(value))
    }
  }

  return text
}
