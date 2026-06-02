import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const container = style({
  maxWidth: vars.maxWidth,
  margin: '0 auto',
  padding: '1rem',
  '@media': {
    'screen and (min-width: 768px)': {
      padding: '2rem',
    },
  },
})
