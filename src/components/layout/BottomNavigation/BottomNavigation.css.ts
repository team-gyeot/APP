import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const navStyle = style({
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: vars.zIndex.sticky,
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  boxSizing: 'border-box',
  height: vars.size.bottomNav,
  paddingTop: '10px',
  paddingBottom: '31px',
  backgroundColor: colors.surface[1],
  borderTop: `1px solid ${colors.brand.line}`,
})

export const linkStyle = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    minWidth: 0,
    color: '#8A958E',
    fontSize: '11px',
    fontWeight: vars.fontWeight.medium,
    lineHeight: '16px',
  },
  variants: {
    active: {
      true: {
        color: colors.brand.accent,
        fontWeight: vars.fontWeight.bold,
      },
    },
  },
})

export const iconStyle = style({
  display: 'block',
})
