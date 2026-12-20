import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'
import { bodySmall, heading2, titleSmall } from '@/styles/typography.css.ts'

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
  alignItems: 'flex-start',
  gap: vars.space[2],
  paddingInline: '2px',
})

export const eyebrow = style([
  bodySmall,
  { color: colors.brand.muted, lineHeight: '19px', marginBottom: vars.space[3] },
])
export const greeting = style([
  heading2,
  { color: colors.brand.ink, fontSize: '21px', fontWeight: 900, lineHeight: '27.5px' },
])
export const mascot = style({ flexShrink: 0, objectFit: 'contain' })

export const missionCard = style({
  marginTop: '2px',
  borderRadius: vars.radius.card,
  padding: '18px',
  backgroundColor: colors.brand.accent,
  color: colors.brand.accentInk,
})

export const missionTitle = style([
  bodySmall,
  { color: colors.brand.accentMuted, lineHeight: '19px' },
])
export const missionStats = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: vars.space[2],
})
export const count = style({
  color: colors.brand.accentMuted,
  fontSize: '15px',
  fontWeight: vars.fontWeight.medium,
  whiteSpace: 'nowrap',
})
export const recordedCount = style({
  fontSize: '40px',
  fontWeight: 900,
  lineHeight: '44px',
  letterSpacing: '-1px',
  color: colors.brand.accentInk,
})
export const encouragement = style([
  titleSmall,
  { fontWeight: vars.fontWeight.bold, lineHeight: '19.5px', textAlign: 'right' },
])
export const progress = style({
  display: 'block',
  width: '100%',
  height: vars.space[2],
  marginBlock: vars.space[3],
  appearance: 'none',
  border: 0,
  borderRadius: '2px',
  overflow: 'hidden',
  backgroundColor: colors.brand.accentTrack,
  selectors: {
    '&::-webkit-progress-bar': { backgroundColor: 'transparent' },
    '&::-webkit-progress-value': { backgroundColor: colors.brand.accentInk },
    '&::-moz-progress-bar': { backgroundColor: colors.brand.accentInk },
  },
})

export const week = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: '6px',
  marginBottom: vars.space[3],
})
export const weekday = recipe({
  base: {
    display: 'grid',
    placeItems: 'center',
    height: '34px',
    border: `1px solid ${colors.brand.accentOutline}`,
    borderRadius: vars.radius.sm,
    color: colors.brand.accentMuted,
    fontSize: vars.fontSize.xs,
    fontWeight: vars.fontWeight.bold,
  },
  variants: {
    recorded: { true: { backgroundColor: colors.brand.accentInk, color: colors.brand.accent } },
  },
})
export const emptyMission = style({ marginBlock: vars.space[4] })

export const card = style({
  marginTop: vars.space[3],
  padding: vars.space[4],
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.card,
})
export const cardTitle = style([
  titleSmall,
  {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: colors.brand.ink,
    fontSize: '15px',
    fontWeight: vars.fontWeight.bold,
    lineHeight: '22px',
  },
])
export const description = style([bodySmall, { color: colors.brand.muted, lineHeight: '19px' }])
export const actions = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '10px',
  marginTop: vars.space[2],
})
export const lessonCard = style([card, { display: 'flex', alignItems: 'center', gap: '10px' }])
export const lessonText = style({ flex: 1, minWidth: 0 })
export const dday = style({
  color: colors.brand.accent,
  fontSize: vars.fontSize.md,
  fontWeight: vars.fontWeight.bold,
  whiteSpace: 'nowrap',
})
