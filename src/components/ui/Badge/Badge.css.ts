import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const badgeRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '23px',
    padding: '2px 10px',
    border: '1px solid transparent',
    borderRadius: '4px',
    fontFamily: vars.fontFamily.sans,
    fontSize: '12px',
    fontWeight: vars.fontWeight.bold,
    lineHeight: '19.2px',
    letterSpacing: '0.5px',
    whiteSpace: 'nowrap',
  },
  variants: {
    tone: {
      neutral: {
        backgroundColor: colors.brand.chip,
        borderColor: colors.brand.chipLine,
        color: colors.brand.ink,
      },
      outline: {
        backgroundColor: colors.brand.card,
        borderColor: colors.brand.line2,
        color: colors.brand.ink2,
      },
      status: {
        backgroundColor: colors.brand.okBg,
        borderColor: colors.brand.ok,
        color: colors.brand.ok,
      },
    },
  },
  defaultVariants: {
    tone: 'neutral',
  },
})
