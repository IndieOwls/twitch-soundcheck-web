import { globalStyle } from '@vanilla-extract/css'
import { vars } from './index.css.ts'

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
})

globalStyle('*', {
  margin: 0,
  padding: 0,
})

globalStyle('html', {
  WebkitTextSizeAdjust: '100%',
  textRendering: 'optimizeLegibility',
  scrollBehavior: 'smooth',
})

globalStyle('body', {
  fontFamily: vars.fonts.sans,
  fontSize: 'clamp(1rem, 0.9rem + 0.25vw, 1.125rem)',
  lineHeight: 1.7,
  color: vars.colors.text,
  backgroundColor: vars.colors.background,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
})

globalStyle('img, picture, video, canvas, svg', {
  display: 'block',
  maxWidth: '100%',
})

globalStyle('input, button, textarea, select', {
  font: 'inherit',
})

globalStyle('p, h1, h2, h3, h4, h5, h6', {
  overflowWrap: 'break-word',
})

globalStyle('h1, h2, h3, h4, h5, h6', {
  lineHeight: 1.3,
  color: vars.colors.text,
})

globalStyle('h1', {
  fontSize: 'clamp(1.75rem, 1.5rem + 1vw, 2.5rem)',
  margin: '1.5em 0 0.5em',
})

globalStyle('h2', {
  fontSize: 'clamp(1.375rem, 1.25rem + 0.5vw, 1.75rem)',
  margin: '1.25em 0 0.5em',
})

globalStyle('h3', {
  fontSize: 'clamp(1.125rem, 1rem + 0.25vw, 1.375rem)',
  margin: '1em 0 0.5em',
})

globalStyle('a', {
  color: vars.colors.link,
  textDecoration: 'none',
})

globalStyle('a:hover', {
  textDecoration: 'underline',
})

globalStyle('a:visited', {
  color: vars.colors.linkVisited,
})

globalStyle('p', {
  marginBottom: '1em',
})

globalStyle('ul, ol', {
  marginBottom: '1em',
  paddingLeft: '1.5em',
})

globalStyle('li', {
  marginBottom: '0.25em',
})

globalStyle('blockquote', {
  borderLeft: `3px solid ${vars.colors.border}`,
  margin: '1em 0',
  padding: '0.5em 1em',
  color: vars.colors.secondary,
})

globalStyle('code', {
  fontFamily: vars.fonts.mono,
  fontSize: '0.875em',
  background: vars.colors.codeBg,
  padding: '0.15em 0.35em',
  borderRadius: 3,
})

globalStyle('pre', {
  fontFamily: vars.fonts.mono,
  fontSize: '0.875em',
  background: vars.colors.codeBg,
  padding: '1em',
  borderRadius: 4,
  overflowX: 'auto',
  marginBottom: '1em',
})

globalStyle('pre code', {
  background: 'none',
  padding: 0,
  borderRadius: 0,
})

globalStyle('hr', {
  border: 'none',
  borderTop: `1px solid ${vars.colors.border}`,
  margin: '2em 0',
})

globalStyle('::selection', {
  background: vars.colors.primary,
  color: '#fff',
})

globalStyle(':focus-visible', {
  outline: `2px solid ${vars.colors.primary}`,
  outlineOffset: 2,
})

globalStyle(':focus:not(:focus-visible)', {
  outline: 'none',
})

globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animationDuration: '0.01ms !important',
      animationIterationCount: '1 !important',
      transitionDuration: '0.01ms !important',
    },
  },
})

globalStyle('html', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      scrollBehavior: 'auto',
    },
  },
})
