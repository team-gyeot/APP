import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'
import { close, description, handle, header, overlay, sheet, title } from './AmountSheet.css.ts'

export { close, description, handle, header, overlay, sheet, title }

export const sectionTitle = style({
  margin: `${vars.space[4]} 0 0`,
  color: colors.brand.ink,
  fontSize: '13px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '19px',
})

export const list = style({
  margin: `${vars.space[2]} 0 0`,
  padding: 0,
  listStyle: 'none',
})

export const item = style({
  padding: `${vars.space[3]} 0`,
  borderTop: `1px solid ${colors.brand.canvas}`,
})

export const itemButton = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[2],
  width: '100%',
  minHeight: vars.size.touch,
  border: 0,
  padding: 0,
  background: 'none',
  textAlign: 'left',
  cursor: 'pointer',
})

export const check = style({
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  width: '22px',
  height: '22px',
  marginTop: '2px',
  border: `1px solid ${colors.brand.line2}`,
  borderRadius: vars.radius.sm,
  backgroundColor: colors.brand.card,
})

export const checkOn = style({
  borderColor: colors.brand.accent,
  backgroundColor: colors.brand.accent,
})

export const itemText = style({
  flex: 1,
  minWidth: 0,
})

export const itemName = style({
  display: 'block',
  color: colors.brand.ink,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
  lineHeight: '20.5px',
})

export const itemHint = style({
  display: 'block',
  color: colors.brand.muted,
  fontSize: vars.fontSize.xs,
  lineHeight: '17.5px',
})

export const selected = style({
  color: colors.brand.accent,
  fontSize: '12.5px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '18px',
})

export const amountRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[2],
  marginTop: vars.space[3],
  paddingLeft: '30px',
})

export const amountLabel = style({
  color: colors.brand.muted,
  fontSize: '13px',
  lineHeight: '19px',
  whiteSpace: 'nowrap',
})

export const amountField = style({
  display: 'flex',
  alignItems: 'center',
  flex: 1,
  minWidth: 0,
  height: '42px',
  padding: `0 ${vars.space[3]}`,
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.md,
  backgroundColor: colors.brand.card,
})

export const amountInput = style({
  width: '100%',
  height: 'auto',
  padding: 0,
  border: 0,
  textAlign: 'left',
})

export const amountUnit = style({
  color: colors.brand.muted,
  fontSize: '13px',
  whiteSpace: 'nowrap',
})

export const customList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[2],
  marginTop: vars.space[2],
})

export const customRow = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 88px',
  gap: vars.space[2],
})

export const nameInput = style({
  width: '100%',
  height: '42px',
  padding: `0 ${vars.space[3]}`,
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.md,
  textAlign: 'left',
})

export const addCustom = style({
  marginTop: vars.space[3],
  minHeight: vars.size.touch,
  border: 0,
  padding: 0,
  background: 'none',
  color: colors.brand.accent,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
  textAlign: 'left',
  cursor: 'pointer',
})

export const submit = style({
  marginTop: vars.space[4],
})
