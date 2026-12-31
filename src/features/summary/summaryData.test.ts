import { describe, expect, it } from 'vitest'
import {
  buildSummary,
  getSummary,
  monthlyGoalProgress,
  parseTarget,
  saveGoal,
  suggestedTarget,
  summarizeRecords,
  type DailyRecord,
} from './summaryData'

describe('요약 집계', () => {
  it('주간 변동 지출에 월 고정비를 더하지 않는다', async () => {
    const summary = await getSummary('week', '2026-12-13')
    expect(summary.variableWon).toBe(380_000)
    expect(summary.fixedWon).toBe(510_000)
    expect(summary.categoryTotals.reduce((sum, entry) => sum + entry.won, 0)).toBe(380_000)
  })

  it('월 경계를 가로지르는 기간에서 전체 기록과 실천 기록을 분리한다', () => {
    const summary = summarizeRecords(
      [
        { date: '2026-12-31', scope: 'FULL_CATEGORIES', amounts: { 식비: 0, 배달: 50_000 } },
        { date: '2027-01-01', scope: 'GOAL_ONLY', amounts: { 배달: 20_000 } },
      ],
      '2026-12-31',
      '2027-01-02',
    )

    expect(summary).toMatchObject({
      variableWon: 50_000,
      categoryTotals: [
        { category: '배달', won: 50_000 },
        { category: '식비', won: 0 },
      ],
      fullRecordDays: 1,
      goalOnlyRecordDays: 1,
      days: [
        { date: '2026-12-31', recorded: true },
        { date: '2027-01-01', recorded: true },
        { date: '2027-01-02', recorded: false },
      ],
    })
  })

  it('실천만 기록한 기간의 미입력 항목을 0원 분류로 만들지 않는다', () => {
    const summary = summarizeRecords(
      [{ date: '2026-12-29', scope: 'GOAL_ONLY', amounts: { 배달: 0 } }],
      '2026-12-28',
      '2027-01-03',
    )
    expect(summary.categoryTotals).toEqual([])
    expect(summary.fullRecordDays).toBe(0)
  })

  it('월간 합계에는 확인한 고정비만 더하고 월 경계의 주간 고정비는 조회일 기준이다', async () => {
    const month = await getSummary('month', '2026-12-13')
    expect(month).toMatchObject({ fixedWon: 510_000, variableWon: 610_000, totalWon: 1_120_000 })
    const week = await getSummary('week', '2026-12-01')
    expect(week).toMatchObject({
      start: '2026-11-30',
      fixedMonth: '2026-12',
      fixedWon: 510_000,
      totalWon: null,
    })
  })

  it('혼합 기간의 합계와 비교를 숨기고 실천 기록을 별도로 집계한다', () => {
    const records: DailyRecord[] = [
      { date: '2026-12-01', scope: 'FULL_CATEGORIES', amounts: { 식비: 10_000 } },
      { date: '2026-12-02', scope: 'GOAL_ONLY', amounts: { 배달: 20_000 } },
    ]
    expect(buildSummary(records, 'month', '2026-12-02')).toMatchObject({
      variableWon: 10_000,
      fullRecordDays: 1,
      goalOnlyRecordDays: 1,
      totalWon: null,
    })
    expect(buildSummary(records, 'week', '2026-12-02')).toMatchObject({
      changeWon: null,
      decrease: null,
    })
  })

  it('목표 적용일과 조회 월에 해당하는 선택 항목만 누적하고 미기록과 0원을 구분한다', () => {
    const goal = { category: '배달', targetWon: 150_000, startsOn: '2026-12-02' } as const
    const records: DailyRecord[] = [
      { date: '2026-12-01', scope: 'FULL_CATEGORIES', amounts: { 배달: 30_000 } },
      { date: '2026-12-02', scope: 'FULL_CATEGORIES', amounts: { 배달: 0 } },
      { date: '2026-12-03', scope: 'GOAL_ONLY', amounts: { 배달: 20_000 } },
      { date: '2026-12-04', scope: 'GOAL_ONLY', amounts: { 식비: 50_000 } },
    ]
    expect(monthlyGoalProgress(records, goal, '2026-12-02')).toBe(0)
    expect(monthlyGoalProgress(records, goal, '2026-12-04')).toBe(20_000)
    expect(monthlyGoalProgress(records, goal, '2027-01-01')).toBeNull()
  })

  it('금액 수정은 진행액을 유지하고 항목을 바꾸면 이전 실천액을 가져오지 않는다', async () => {
    await saveGoal({ category: '배달', targetWon: 150_000 })
    await saveGoal({ category: '배달', targetWon: 200_000 })
    expect((await getSummary('week', '2026-12-13')).goalProgressWon).toBe(80_000)
    await saveGoal({ category: '교통', targetWon: 50_000 })
    expect((await getSummary('month', '2026-12-13')).goalProgressWon).toBeNull()
  })

  it('추천값을 만 원 단위로 내리고 입력값을 원으로 변환한다', () => {
    expect(suggestedTarget(110_000)).toBe(15)
    expect(parseTarget('15')).toBe(150_000)
    expect(parseTarget('')).toBeNull()
    expect(parseTarget('0')).toBeNull()
    expect(parseTarget('1.5')).toBeNull()
  })
})
