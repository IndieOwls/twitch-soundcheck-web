import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const wrapper = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '50vh',
  textAlign: 'center',
})

export const heading = style({
  fontSize: 'clamp(1.5rem, 1rem + 2vw, 2.5rem)',
  margin: '0 0 0.75em',
})

export const text = style({
  color: vars.colors.secondary,
  maxWidth: '24rem',
  margin: 0,
})
