import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const inputStyle = style({
  boxSizing: 'border-box',
  width: '82px',
  height: '34px',
  padding: '6px 8px',
  border: `1px solid ${colors.brand.line}`,
  borderRadius: '4px',
  backgroundColor: colors.brand.card,
  color: colors.brand.ink,
  fontFamily: vars.fontFamily.sans,
  fontSize: '15px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '24px',
  letterSpacing: '-0.1px',
  textAlign: 'right',
  selectors: {
    '&:focus': {
      outline: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${colors.brand.accent}`,
      outlineOffset: '2px',
    },
  },
})
