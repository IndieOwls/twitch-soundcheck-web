import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const nav = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.75rem 1rem',
  borderBottom: `1px solid ${vars.colors.border}`,
  position: 'relative',
  '@media': {
    'screen and (min-width: 768px)': {
      padding: '1rem 2rem',
    },
  },
})

export const brand = style({
  fontWeight: 700,
  fontSize: '1.125rem',
  color: vars.colors.text,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      textDecoration: 'none',
    },
  },
})

export const hamburger = style({
  display: 'block',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '0.5rem',
  color: vars.colors.text,
  lineHeight: 1,
  '@media': {
    'screen and (min-width: 768px)': {
      display: 'none',
    },
  },
})

export const navLinks = style({
  display: 'none',
  flexDirection: 'column',
  gap: '0.5rem',
  position: 'absolute',
  top: '100%',
  left: 0,
  right: 0,
  background: vars.colors.background,
  padding: '0.75rem 1rem',
  borderBottom: `1px solid ${vars.colors.border}`,
  zIndex: 10,
  '@media': {
    'screen and (min-width: 768px)': {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: '1.25rem',
      position: 'static',
      background: 'none',
      borderBottom: 'none',
      padding: 0,
    },
  },
})

export const navLinksOpen = style({
  display: 'flex',
})

export const navLink = style({
  color: vars.colors.secondary,
  textDecoration: 'none',
  fontSize: '0.9375rem',
  selectors: {
    '&:hover': {
      color: vars.colors.text,
      textDecoration: 'none',
    },
  },
})

export const navButton = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: vars.colors.secondary,
  fontSize: '0.9375rem',
  padding: 0,
  textAlign: 'left',
  selectors: {
    '&:hover': {
      color: vars.colors.text,
    },
  },
  '@media': {
    'screen and (min-width: 768px)': {
      textAlign: 'center',
    },
  },
})

export const toggleBtn = style({
  background: 'none',
  border: `1px solid ${vars.colors.border}`,
  borderRadius: 4,
  cursor: 'pointer',
  color: vars.colors.text,
  fontSize: '0.8125rem',
  padding: '0.25rem 0.5rem',
  selectors: {
    '&:hover': {
      borderColor: vars.colors.primary,
    },
  },
})

export const divider = style({
  display: 'none',
  color: vars.colors.border,
  '@media': {
    'screen and (min-width: 768px)': {
      display: 'inline',
    },
  },
})
