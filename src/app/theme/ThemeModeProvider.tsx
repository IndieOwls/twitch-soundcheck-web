import { useState, useCallback, useMemo, useEffect, type ReactNode } from 'react'
import { lightThemeClass, darkThemeClass } from './index.css'
import { ThemeModeContext, type ThemeMode } from './ThemeModeContext'

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light')

  const toggle = useCallback(() => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle])
  const themeClass = mode === 'light' ? lightThemeClass : darkThemeClass

  // Apply theme class to <html> so CSS variables cascade down to body
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove(lightThemeClass, darkThemeClass)
    root.classList.add(themeClass)
    return () => root.classList.remove(themeClass)
  }, [themeClass])

  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>
}
