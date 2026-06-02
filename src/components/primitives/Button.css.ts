import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.65rem 1.5rem',
  fontSize: '0.9375rem',
  fontWeight: 600,
  borderRadius: 4,
  cursor: 'pointer',
  lineHeight: 1.4,
  border: 'none',
  color: '#fff',
  background: vars.colors.primary,
  selectors: {
    '&:disabled': {
      opacity: 0.6,
      cursor: 'not-allowed',
    },
  },
})

export const ghost = style({
  background: 'none',
  border: 'none',
  color: vars.colors.secondary,
  selectors: {
    '&:hover': {
      color: vars.colors.text,
    },
  },
})
