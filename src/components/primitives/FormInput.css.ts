import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
})

export const label = style({
  fontWeight: 600,
  fontSize: '0.9375rem',
})

export const input = style({
  padding: '0.65rem 0.75rem',
  border: `1px solid ${vars.colors.border}`,
  borderRadius: 4,
  background: vars.colors.background,
  color: vars.colors.text,
  selectors: {
    '&[aria-invalid="true"]': {
      borderColor: '#c62828',
    },
  },
})

export const errorText = style({
  fontSize: '0.8125rem',
  color: '#c62828',
  margin: 0,
})
