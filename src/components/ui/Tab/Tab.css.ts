import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const list = style({
  display: 'flex',
  alignItems: 'stretch',
  gap: '22px',
  paddingLeft: '2px',
  borderBottom: `1px solid ${colors.brand.line}`,
})

export const tab = recipe({
  base: {
    height: '38.5px',
    padding: '6px 0 10px',
    borderBottom: '2px solid transparent',
    marginBottom: '-1px',
    background: 'none',
    color: colors.brand.muted,
    fontFamily: vars.fontFamily.sans,
    fontSize: vars.fontSize.sm,
    fontWeight: vars.fontWeight.regular,
    lineHeight: '20.5px',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  variants: {
    selected: {
      true: {
        borderBottomColor: colors.brand.accent,
        color: colors.brand.accent,
        fontWeight: vars.fontWeight.bold,
      },
    },
  },
})
