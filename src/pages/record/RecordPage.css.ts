import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const page = style({
  minHeight: '100%',
  display: 'flex',
  flexDirection: 'column',
  padding: `${vars.space[3]} ${vars.space[5]} ${vars.space[5]}`,
  backgroundColor: colors.brand.canvas,
  color: colors.brand.ink,
})

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  gap: vars.space[2],
})

export const date = style({
  margin: 0,
  color: colors.brand.muted,
  fontSize: '13px',
  lineHeight: '19px',
})

export const title = style({
  margin: `${vars.space[1]} 0 0`,
  color: colors.brand.ink,
  fontSize: '21px',
  fontWeight: 900,
  lineHeight: '27.5px',
  letterSpacing: '-0.5px',
})

export const days = style({
  margin: 0,
  color: colors.brand.hint,
  fontSize: '13px',
  fontWeight: vars.fontWeight.medium,
  lineHeight: '19px',
  whiteSpace: 'nowrap',
})

export const totalCard = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: vars.space[3],
  marginTop: vars.space[3],
  padding: `${vars.space[4]} ${vars.space[4]} 18px`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.total,
  color: colors.brand.accentInk,
})

export const totalLabel = style({
  margin: 0,
  color: colors.brand.accentMuted,
  fontSize: '13px',
  lineHeight: '19px',
})

export const totalAmount = style({
  margin: '2px 0 0',
  color: colors.brand.accentInk,
  fontSize: '26px',
  fontWeight: 900,
  lineHeight: '37.5px',
  letterSpacing: '-0.5px',
})

export const totalUnit = style({
  marginLeft: '4px',
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
})

export const totalHint = style({
  margin: 0,
  color: colors.brand.accentMuted,
  fontSize: vars.fontSize.xs,
  lineHeight: '17.5px',
  textAlign: 'right',
})

export const tiles = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: vars.space[2],
  marginTop: vars.space[3],
})

export const tile = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '81.5px',
    padding: `${vars.space[3]} ${vars.space[3]} 10px`,
    border: `1px solid ${colors.brand.cardLine}`,
    borderRadius: vars.radius.button,
    backgroundColor: colors.brand.card,
    textAlign: 'left',
    cursor: 'pointer',
  },
  variants: {
    filled: {
      true: { borderColor: colors.brand.accent },
    },
  },
})

export const tileLabel = style({
  color: colors.brand.ink,
  fontSize: '13.5px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '19.5px',
})

export const tileAmount = style({
  alignSelf: 'flex-end',
  color: colors.brand.ink,
  fontSize: vars.fontSize.lg,
  fontWeight: 900,
  lineHeight: '26px',
})

export const tileAmountEmpty = style({
  color: colors.brand.line2,
})

export const tileUnit = style({
  marginLeft: '2px',
  color: colors.brand.muted,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.medium,
})

export const card = style({
  marginTop: vars.space[3],
  padding: `${vars.space[3]} ${vars.space[4]} ${vars.space[2]}`,
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.card,
})

export const cardHeader = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: vars.space[2],
})

export const cardTitle = style({
  margin: 0,
  color: colors.brand.ink,
  fontSize: '15px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '22px',
})

export const cardHint = style({
  margin: 0,
  color: colors.brand.muted,
  fontSize: '13px',
  lineHeight: '19px',
})

export const costList = style({
  margin: `${vars.space[2]} 0 0`,
  padding: 0,
  listStyle: 'none',
})

export const costItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[2],
  minHeight: '41px',
  borderTop: `1px solid ${colors.brand.canvas}`,
})

export const costToggle = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[2],
  width: '100%',
  minHeight: vars.size.touch,
  padding: 0,
  border: 0,
  background: 'none',
  textAlign: 'left',
  cursor: 'pointer',
})

export const checkButton = style({
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  width: '22px',
  height: '22px',
  padding: 0,
  border: `1px solid ${colors.brand.line2}`,
  borderRadius: vars.radius.sm,
  backgroundColor: colors.brand.card,
})

export const checkButtonOn = style({
  borderColor: colors.brand.accent,
  backgroundColor: colors.brand.accent,
})

export const costName = style({
  flex: 1,
  minWidth: 0,
  color: colors.brand.ink,
  fontSize: vars.fontSize.sm,
  lineHeight: '20.5px',
})

export const costAmount = style({
  color: colors.brand.ink,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
  lineHeight: '20.5px',
})

export const addCost = style({
  marginLeft: 'auto',
  minHeight: vars.size.touch,
  border: 0,
  padding: 0,
  background: 'none',
  color: colors.brand.warn,
  fontSize: '12.5px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '18px',
  cursor: 'pointer',
})

export const memoCard = style({
  marginTop: vars.space[3],
  padding: `${vars.space[3]} ${vars.space[4]}`,
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.card,
})

export const memoInput = style({
  display: 'block',
  width: '100%',
  marginTop: vars.space[2],
  padding: 0,
  border: 0,
  resize: 'none',
  background: 'transparent',
  color: colors.brand.hint,
  fontFamily: vars.fontFamily.sans,
  fontSize: '13px',
  lineHeight: '19px',
  selectors: {
    '&::placeholder': {
      color: colors.brand.hint,
    },
  },
})

export const save = style({
  marginTop: 'auto',
  paddingTop: vars.space[5],
})
