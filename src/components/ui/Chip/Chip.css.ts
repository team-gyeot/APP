import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const chipRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '50px',
    padding: '14px 28px',
    border: `1px solid ${colors.brand.line2}`,
    borderRadius: '12px',
    backgroundColor: colors.brand.card,
    color: colors.brand.ink,
    fontFamily: vars.fontFamily.sans,
    fontSize: '15px',
    fontWeight: vars.fontWeight.bold,
    lineHeight: '24px',
    letterSpacing: '-0.1px',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  variants: {
    selected: {
      true: {
        padding: '14px 26px',
        borderColor: colors.brand.accent,
        backgroundColor: colors.brand.accent,
        color: colors.brand.accentInk,
      },
    },
  },
})
