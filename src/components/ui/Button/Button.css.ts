import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid transparent',
    borderRadius: vars.radius.full,
    fontFamily: vars.fontFamily.sans,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    userSelect: 'none',
    selectors: {
      '&:disabled': {
        cursor: 'not-allowed',
        opacity: 0.45,
      },
    },
  },
  variants: {
    variant: {
      primary: {
        backgroundColor: colors.brand.accent,
        borderColor: colors.brand.accent,
        color: colors.brand.accentInk,
      },
      secondary: {
        backgroundColor: colors.brand.infoBg,
        borderColor: colors.brand.infoBg,
        color: colors.brand.accent,
      },
      outline: {
        backgroundColor: colors.brand.card,
        borderColor: colors.brand.line2,
        borderStyle: 'dashed',
        color: colors.brand.ink2,
      },
    },
    size: {
      /** Figma L. 하단 고정 영역 */
      lg: {
        height: '61px',
        padding: '16px 32px',
        fontSize: '17px',
        fontWeight: '900',
        lineHeight: '27.2px',
      },
      /** Figma M */
      md: {
        height: '50px',
        padding: '14px 24px',
        fontSize: '15px',
        fontWeight: '900',
        lineHeight: '24px',
      },
      /** Figma S */
      sm: {
        height: '31px',
        padding: '4px 12px 6px',
        borderRadius: '4px',
        fontSize: '13px',
        fontWeight: vars.fontWeight.regular,
        lineHeight: '20.8px',
        letterSpacing: '-0.1px',
      },
    },
    fullWidth: {
      true: {
        width: '100%',
      },
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'secondary', size: 'lg' },
      style: {
        height: '58px',
        padding: '18px 32px',
        fontSize: '15px',
        lineHeight: '24px',
      },
    },
    {
      variants: { variant: 'primary', size: 'md' },
      style: {
        padding: '14px 26px',
      },
    },
  ],
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
  },
})
