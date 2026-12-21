import { describe, expect, it } from 'vitest'
import { daysUntil, hasMissingFixedCosts } from './homeData'

describe('daysUntil', () => {
  const today = new Date(2026, 11, 21, 23, 45)

  it.each([
    ['2026-12-23', 2],
    ['2026-12-23T00:00:00+09:00', 2],
    ['2026-12-23T23:59:59-05:00', 2],
    ['2026-12-21T00:00:00Z', 0],
    ['2026-12-20', -1],
    ['2027-01-01', 11],
  ])('returns calendar days for %s', (date, expected) => {
    expect(daysUntil(date, today)).toBe(expected)
  })

  it('counts across a leap day', () => {
    expect(daysUntil('2024-03-01', new Date(2024, 1, 28))).toBe(2)
  })

  it.each([null, '', 'invalid', '2026-02-30', '2026-12-23T25:00:00+09:00'])(
    'returns null for an absent or invalid date (%s)',
    (date) => {
      expect(daysUntil(date, today)).toBeNull()
    },
  )

  it('returns null when today is invalid', () => {
    expect(daysUntil('2026-12-23', new Date(NaN))).toBeNull()
  })
})

describe('hasMissingFixedCosts', () => {
  it.each([
    [['월세'], true],
    [[], false],
    [['공과금'], false],
    [['월세', '공과금'], false],
    [['월세', '난방비'], false],
    [['월세', '공과금', '난방비'], false],
  ] as const)('returns the notice condition for %j', (fixedCosts, expected) => {
    expect(hasMissingFixedCosts([...fixedCosts])).toBe(expected)
  })
})
