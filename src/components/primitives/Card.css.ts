import { style } from '@vanilla-extract/css'
import { vars } from '../../app/theme/index.css.ts'

export const card = style({
  border: `1px solid ${vars.colors.border}`,
  borderRadius: 4,
  padding: '1.5rem',
})
