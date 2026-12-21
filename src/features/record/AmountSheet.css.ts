import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: vars.zIndex.overlay,
  backgroundColor: 'rgba(22, 33, 27, 0.45)',
})

export const sheet = style({
  position: 'fixed',
  left: '50%',
  bottom: 0,
  zIndex: vars.zIndex.modal,
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: '720px',
  maxHeight: '92%',
  padding: `${vars.space[3]} ${vars.space[5]} calc(${vars.space[5]} + env(safe-area-inset-bottom))`,
  borderRadius: `${vars.radius.xl} ${vars.radius.xl} 0 0`,
  backgroundColor: colors.brand.card,
  transform: 'translateX(-50%)',
  overflowY: 'auto',
})

export const handle = style({
  width: '40px',
  height: '4px',
  margin: `0 auto ${vars.space[3]}`,
  borderRadius: vars.radius.full,
  backgroundColor: colors.brand.line,
})

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: vars.space[3],
})

export const title = style({
  margin: 0,
  color: colors.brand.ink,
  fontSize: '17px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '24.5px',
})

export const description = style({
  margin: `${vars.space[1]} 0 0`,
  color: colors.brand.muted,
  fontSize: '13px',
  lineHeight: '19px',
})

export const close = style({
  minWidth: vars.size.touch,
  minHeight: vars.size.touch,
  border: 0,
  padding: 0,
  background: 'none',
  color: colors.brand.muted,
  fontSize: '13px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '19px',
  cursor: 'pointer',
})

export const amountRow = style({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'flex-end',
  gap: vars.space[1],
  marginTop: vars.space[4],
  paddingBottom: vars.space[2],
  borderBottom: `2px solid ${colors.brand.accent}`,
})

export const amount = style({
  color: colors.brand.ink,
  fontSize: '34px',
  fontWeight: 900,
  lineHeight: '49.5px',
  letterSpacing: '-1px',
})

export const unit = style({
  paddingBottom: '6px',
  color: colors.brand.muted,
  fontSize: vars.fontSize.md,
  fontWeight: vars.fontWeight.medium,
  lineHeight: '23px',
})

export const quickRow = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: vars.space[2],
  marginTop: vars.space[4],
})

export const quickButton = style({
  minHeight: vars.size.touch,
  border: 0,
  borderRadius: vars.radius.md,
  backgroundColor: colors.brand.canvas,
  color: colors.brand.muted,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
  cursor: 'pointer',
})

export const keypad = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: vars.space[2],
  marginTop: vars.space[3],
})

export const key = style({
  display: 'grid',
  placeItems: 'center',
  minHeight: '50px',
  border: 0,
  borderRadius: vars.radius.button,
  backgroundColor: colors.brand.key,
  color: colors.brand.ink,
  fontSize: vars.fontSize.xl,
  fontWeight: vars.fontWeight.bold,
  cursor: 'pointer',
})

export const complete = style({
  marginTop: vars.space[4],
})
