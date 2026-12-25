export const categories = ['식비', '배달', '약속·선물', '교통', '기타'] as const
export type Category = (typeof categories)[number]
export type Period = 'week' | 'month'
export type Goal = { category: Category; targetWon: number }
export type DailyRecord = {
  date: string
  scope: 'FULL_CATEGORIES' | 'GOAL_ONLY'
  amounts: Partial<Record<Category, number>>
}

const dayMs = 86_400_000
const wonPerMan = 10_000
const wonFormatter = new Intl.NumberFormat('ko-KR')

// 재현 가능한 화면 검증을 위해 서울 달력 기준의 피그마 예시 날짜를 사용합니다.
export const mockToday = '2026-12-13'
type ActiveGoal = Goal & { startsOn: string }
const goalHistory: { goal: ActiveGoal; records: DailyRecord[] }[] = []

const mockFixedCosts = [
  { month: '2026-12', amountWon: 300_000, included: true },
  { month: '2026-12', amountWon: 210_000, included: true },
  { month: '2026-12', amountWon: 50_000, included: false },
]

export function confirmedFixedWon(month: string, costs: typeof mockFixedCosts) {
  const monthly = costs.filter((cost) => cost.month === month)
  if (!monthly.length) return null
  return monthly.reduce((sum, cost) => sum + (cost.included ? cost.amountWon : 0), 0)
}

// 최초 목표의 피그마 예시용 진행액입니다. 실천 기록을 전체 지출에 중복 합산하지 않습니다.
const mockGoalProgress: Record<Category, number> = {
  식비: 100_000,
  배달: 80_000,
  '약속·선물': 60_000,
  교통: 20_000,
  기타: 10_000,
}

export function monthlyGoalProgress(records: DailyRecord[], goal: ActiveGoal, date: string) {
  const monthStart = `${date.slice(0, 7)}-01`
  const start = goal.startsOn > monthStart ? goal.startsOn : monthStart
  const amounts = records
    .filter((record) => record.date >= start && record.date <= date)
    .map((record) => record.amounts[goal.category])
    .filter((amount) => amount !== undefined)
  return amounts.length ? amounts.reduce((sum, amount) => sum + amount, 0) : null
}

export function offsetDate(date: string, days: number) {
  return new Date(Date.parse(date) + days * dayMs).toISOString().slice(0, 10)
}

function dateRange(start: string, end: string) {
  const length = Math.round((Date.parse(end) - Date.parse(start)) / dayMs) + 1
  return Array.from({ length }, (_, index) => offsetDate(start, index))
}

function weekStart(date: string) {
  return offsetDate(date, -((new Date(date).getUTCDay() + 6) % 7))
}

function sumCategories(records: DailyRecord[]) {
  const totals = new Map<Category, number>()
  for (const { amounts } of records) {
    for (const category of categories) {
      const amount = amounts[category]
      if (amount !== undefined) totals.set(category, (totals.get(category) ?? 0) + amount)
    }
  }
  return Array.from(totals, ([category, won]) => ({ category, won })).sort((a, b) => b.won - a.won)
}

export function summarizeRecords(records: DailyRecord[], start: string, end: string) {
  const inPeriod = records.filter(({ date }) => date >= start && date <= end)
  const full = inPeriod.filter(({ scope }) => scope === 'FULL_CATEGORIES')
  const practice = inPeriod.filter(({ scope }) => scope === 'GOAL_ONLY')
  const categoryTotals = sumCategories(full)
  const recordedDates = new Set(inPeriod.map(({ date }) => date))
  const dates = dateRange(start, end)
  return {
    categoryTotals,
    fullRecordDays: new Set(full.map(({ date }) => date)).size,
    goalOnlyRecordDays: new Set(practice.map(({ date }) => date)).size,
    variableWon: categoryTotals.reduce((total, { won }) => total + won, 0),
    days: dates.map((date) => ({ date, recorded: recordedDates.has(date) })),
  }
}

function sampleWeek(start: string, amounts: DailyRecord['amounts'][]): DailyRecord[] {
  return amounts.map((entry, index) => ({
    date: offsetDate(start, index),
    scope: 'FULL_CATEGORIES',
    amounts: entry,
  }))
}

const mockRecords = [
  ...sampleWeek('2026-11-30', [
    { 식비: 80_000, 배달: 60_000, '약속·선물': 50_000 },
    { 식비: 80_000 },
    { 배달: 60_000 },
    { '약속·선물': 40_000 },
    { 교통: 30_000 },
    { 기타: 20_000 },
    { 식비: 0 },
  ]),
  ...sampleWeek('2026-12-07', [
    { 식비: 90_000 },
    { 배달: 110_000 },
    { '약속·선물': 80_000 },
    { 교통: 30_000 },
    { 기타: 20_000 },
    { 식비: 50_000 },
    { 식비: 0 },
  ]),
]

export function buildSummary(records: DailyRecord[], period: Period, date: string) {
  const start = period === 'week' ? weekStart(date) : `${date.slice(0, 7)}-01`
  const end = period === 'week' ? offsetDate(start, 6) : date
  const summary = summarizeRecords(records, start, end)
  const fixedMonth = date.slice(0, 7)
  const fixedWon = confirmedFixedWon(fixedMonth, mockFixedCosts)

  const previous = summarizeRecords(records, offsetDate(start, -7), offsetDate(start, -1))
  const comparable =
    period === 'week' &&
    summary.fullRecordDays === 7 &&
    previous.fullRecordDays === 7 &&
    !summary.goalOnlyRecordDays &&
    !previous.goalOnlyRecordDays
  const decrease = summary.categoryTotals
    .map(({ category, won }) => ({
      category,
      won: (previous.categoryTotals.find((entry) => entry.category === category)?.won ?? 0) - won,
    }))
    .sort((a, b) => b.won - a.won)[0]

  return {
    ...summary,
    start,
    end,
    weekNumber: Math.floor((Date.parse(start) - Date.parse('2026-11-30')) / (7 * dayMs)) + 1,
    fixedMonth,
    fixedWon,
    totalWon:
      period === 'month' &&
      fixedWon !== null &&
      summary.fullRecordDays > 0 &&
      !summary.goalOnlyRecordDays
        ? fixedWon + summary.variableWon
        : null,
    changeWon: comparable ? previous.variableWon - summary.variableWon : null,
    decrease: comparable && decrease?.won > 0 ? decrease : null,
  }
}

export async function getSummary(period: Period, date: string) {
  const active = goalHistory.filter(({ goal }) => goal.startsOn <= date).at(-1)
  return {
    ...buildSummary(mockRecords, period, date),
    goal: active?.goal ?? null,
    goalProgressWon: active
      ? monthlyGoalProgress([...mockRecords, ...active.records], active.goal, date)
      : null,
  }
}

export async function getGoalSetup() {
  // 목 데이터는 기준일을 포함한 14일을 사용합니다. 실서비스 경계는 API 계약에 따릅니다.
  const { categoryTotals, fullRecordDays } = summarizeRecords(
    mockRecords,
    offsetDate(mockToday, -13),
    mockToday,
  )
  return {
    categoryTotals,
    canSuggest: fullRecordDays === 14,
    goal: goalHistory.at(-1)?.goal ?? null,
  }
}

export function suggestedTarget(won: number) {
  return Math.floor((won * 2 * 0.7) / wonPerMan)
}

export function parseTarget(value: string) {
  const amount = Number(value) * wonPerMan
  return /^\d+$/.test(value) && Number.isSafeInteger(amount) && amount > 0 ? amount : null
}

export async function saveGoal(goal: Goal) {
  const previous = goalHistory.at(-1)
  const sameCategory = previous?.goal.category === goal.category
  const current = {
    ...goal,
    startsOn: sameCategory ? previous.goal.startsOn : mockToday,
  }
  const records: DailyRecord[] = previous
    ? sameCategory
      ? previous.records
      : []
    : [
        {
          date: mockToday,
          scope: 'GOAL_ONLY',
          amounts: { [goal.category]: mockGoalProgress[goal.category] },
        },
      ]
  goalHistory.push({ goal: current, records })
  return current
}

export function formatWon(won: number) {
  const man = Math.floor(won / wonPerMan)
  const remainder = won % wonPerMan
  if (!man) return `${wonFormatter.format(won)}원`
  if (!remainder) return `${wonFormatter.format(man)}만 원`
  return `${wonFormatter.format(man)}만 ${wonFormatter.format(remainder)}원`
}

export function formatDate(date: string) {
  return `${Number(date.slice(5, 7))}월 ${Number(date.slice(8, 10))}일`
}
