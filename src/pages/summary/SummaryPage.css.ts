import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const page = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[3],
  minHeight: '100%',
  padding: `${vars.space[3]} ${vars.space[5]} ${vars.space[5]}`,
  backgroundColor: colors.brand.canvas,
  color: colors.brand.ink,
})

export const heading = style({ fontSize: vars.fontSize['2xl'], lineHeight: vars.lineHeight.tight })
export const muted = style({ color: colors.brand.muted, fontSize: vars.fontSize.sm })
export const tabs = style({
  display: 'flex',
  gap: vars.space[2],
  borderBottom: `1px solid ${colors.brand.line}`,
  paddingBottom: vars.space[2],
})
export const touch = style({ minHeight: vars.size.touch })
export const card = style({
  display: 'grid',
  gap: vars.space[2],
  padding: vars.space[4],
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  background: colors.brand.card,
  fontSize: vars.fontSize.sm,
})
export const moneyCard = style([
  card,
  {
    display: 'flex',
    gap: vars.space[4],
    alignItems: 'center',
    flexWrap: 'wrap',
  },
])
export const amounts = style({ display: 'grid', gap: vars.space[2], flex: '1 1 128px' })
export const spread = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: vars.space[2],
})
export const donut = style({
  width: '92px',
  aspectRatio: '1',
  borderRadius: vars.radius.full,
  display: 'grid',
  placeItems: 'center',
})
export const legend = style({
  display: 'inline-block',
  width: vars.space[2],
  height: vars.space[2],
  borderRadius: vars.radius.sm,
  marginRight: vars.space[2],
})
export const donutCenter = style({
  display: 'grid',
  placeItems: 'center',
  width: '68%',
  alignContent: 'center',
  textAlign: 'center',
  aspectRatio: '1',
  borderRadius: vars.radius.full,
  background: colors.brand.card,
  fontWeight: vars.fontWeight.bold,
  fontSize: vars.fontSize.xs,
})
export const bar = style({
  height: vars.space[2],
  borderRadius: vars.radius.sm,
  overflow: 'hidden',
  background: colors.brand.line,
})
export const barFill = style({ display: 'block', height: '100%', background: colors.brand.accent })
export const categoryRow = style({
  display: 'grid',
  gridTemplateColumns: '70px minmax(0, 1fr) minmax(52px, auto)',
  alignItems: 'center',
  gap: vars.space[2],
})
export const days = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(15, minmax(0, 1fr))',
  gap: vars.space[1],
})
export const day = style({
  aspectRatio: '1',
  border: `1px solid ${colors.brand.line2}`,
  borderRadius: vars.radius.sm,
  selectors: {
    '&[data-recorded="true"]': {
      background: colors.brand.accent,
      borderColor: colors.brand.accent,
    },
  },
})
export const cardLink = style([card, { color: 'inherit', textDecoration: 'none' }])
export const encouragement = style([
  card,
  {
    gridTemplateColumns: '48px minmax(0, 1fr)',
    alignItems: 'center',
    paddingBlock: vars.space[5],
  },
])
export const back = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[1],
  alignSelf: 'start',
  minHeight: vars.size.touch,
  fontWeight: vars.fontWeight.bold,
  color: 'inherit',
  textDecoration: 'none',
})
export const form = style({ display: 'flex', flexDirection: 'column', flex: 1, gap: vars.space[3] })
export const options = style([card, { minWidth: 0, gap: 0, paddingBlock: vars.space[1] }])
export const option = style({
  display: 'grid',
  gridTemplateColumns: 'auto 72px minmax(0, 1fr) auto',
  alignItems: 'center',
  minHeight: vars.size.touch,
  gap: vars.space[2],
  cursor: 'pointer',
  selectors: { '& + &': { borderTop: `1px solid ${colors.brand.cardLine}` } },
})
export const radio = style({
  width: vars.space[5],
  height: vars.space[5],
  accentColor: colors.brand.accent,
})
export const inputRow = style({ display: 'flex', alignItems: 'center', gap: vars.space[2] })
export const input = style({ minWidth: 0, flex: 1 })
export const submit = style({ marginTop: 'auto', paddingTop: vars.space[8] })

export const cardHeading = style({ fontSize: vars.fontSize.md })
export const categoryList = style({ display: 'grid', gap: vars.space[2] })
