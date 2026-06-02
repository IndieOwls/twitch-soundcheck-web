import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const skipLink = style({
  position: 'absolute',
  top: '-100%',
  left: 0,
  padding: '0.5rem 1rem',
  background: vars.colors.primary,
  color: '#fff',
  zIndex: 9999,
  textDecoration: 'none',
  selectors: {
    '&:focus': {
      top: 0,
    },
  },
})
