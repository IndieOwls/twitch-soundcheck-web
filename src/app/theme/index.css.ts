import { createThemeContract, createTheme } from '@vanilla-extract/css'

const SANS =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

const MONO = '"SF Mono", "Fira Code", "Fira Mono", "Roboto Mono", Menlo, Courier, monospace'

export const vars = createThemeContract({
  colors: {
    background: '',
    text: '',
    primary: '',
    secondary: '',
    border: '',
    link: '',
    linkVisited: '',
    codeBg: '',
  },
  fonts: {
    sans: '',
    mono: '',
  },
  maxWidth: '',
})

export const lightThemeClass = createTheme(vars, {
  colors: {
    background: '#ffffff',
    text: '#454545',
    primary: '#006699',
    secondary: '#666666',
    border: '#e0e0e0',
    link: '#006699',
    linkVisited: '#941352',
    codeBg: '#f4f4f4',
  },
  fonts: {
    sans: SANS,
    mono: MONO,
  },
  maxWidth: '42rem',
})

export const darkThemeClass = createTheme(vars, {
  colors: {
    background: '#1a1a1a',
    text: '#e0e0e0',
    primary: '#66b3ff',
    secondary: '#999999',
    border: '#333333',
    link: '#66b3ff',
    linkVisited: '#c97eb5',
    codeBg: '#2a2a2a',
  },
  fonts: {
    sans: SANS,
    mono: MONO,
  },
  maxWidth: '42rem',
})
