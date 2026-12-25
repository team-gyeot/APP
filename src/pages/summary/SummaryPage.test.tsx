import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { ROUTES } from '@/constants'
import * as data from '@/features/summary/summaryData'
import { renderWithProviders } from '@/test/test-utils'
import { GoalSetupPage } from './GoalSetupPage'
import { SummaryPage } from './SummaryPage'

vi.mock('@/features/summary/summaryData', async (importOriginal) => {
  const actual = await importOriginal<typeof data>()
  return {
    ...actual,
    getSummary: vi.fn(actual.getSummary),
    getGoalSetup: vi.fn(actual.getGoalSetup),
    saveGoal: vi.fn(actual.saveGoal),
  }
})

function renderSummaryFlow(route: string = ROUTES.summary) {
  return renderWithProviders(
    <Routes>
      <Route path={ROUTES.summary} element={<SummaryPage />} />
      <Route path={ROUTES.summaryGoal} element={<GoalSetupPage />} />
    </Routes>,
    { route },
  )
}

beforeEach(() => vi.clearAllMocks())

describe('청년 요약', () => {
  it('월간에서 목표 설정을 취소하면 저장 없이 주간으로 돌아온다', async () => {
    const user = userEvent.setup()
    renderSummaryFlow()
    await screen.findByRole('heading', { name: '2주 차 요약' })
    await user.click(screen.getByRole('button', { name: '이번 달' }))
    await screen.findByRole('heading', { name: '12월 요약' })
    expect(screen.getByText('112만 원')).toBeInTheDocument()
    await user.click(await screen.findByRole('link', { name: '줄일 항목을 정해 보세요' }))
    await user.click(screen.getByRole('link', { name: '주간 요약' }))
    expect(await screen.findByRole('heading', { name: '2주 차 요약' })).toBeInTheDocument()
    expect(data.saveGoal).not.toHaveBeenCalled()
  })

  it('요약 조회 실패 후 다시 시도할 수 있다', async () => {
    vi.mocked(data.getSummary).mockRejectedValueOnce(new Error('조회 실패'))
    const user = userEvent.setup()
    renderSummaryFlow()
    await user.click(await screen.findByRole('button', { name: '다시 시도' }))
    expect(await screen.findByRole('heading', { name: '2주 차 요약' })).toBeInTheDocument()
  })

  it.each([
    { categoryTotals: [], canSuggest: false },
    { categoryTotals: [{ category: '배달' as const, won: 110_000 }], canSuggest: false },
    { categoryTotals: [{ category: '배달' as const, won: 1_000 }], canSuggest: true },
  ])('기록 부족 또는 추천액 0만 원이면 직접 입력한다 ($canSuggest)', async (setup) => {
    vi.mocked(data.getGoalSetup).mockResolvedValueOnce({ ...setup, goal: null })
    const user = userEvent.setup()
    renderSummaryFlow(ROUTES.summaryGoal)
    await user.click(await screen.findByRole('radio', { name: /배달/ }))
    const input = screen.getByRole('textbox', { name: '한 달 목표 금액 · 배달' })
    expect(input).toHaveValue('')
    await user.type(input, '12')
    expect(screen.getByRole('button', { name: '배달로 정하기' })).toBeEnabled()
  })

  it('혼합 월에는 평균과 합산 도넛을 숨기고 기록일수를 구분한다', async () => {
    const summary = data.buildSummary(
      [
        { date: '2026-12-01', scope: 'FULL_CATEGORIES', amounts: { 식비: 20_000 } },
        { date: '2026-12-02', scope: 'GOAL_ONLY', amounts: { 배달: 30_000 } },
      ],
      'month',
      '2026-12-02',
    )
    vi.mocked(data.getSummary).mockResolvedValueOnce({
      ...summary,
      goal: null,
      goalProgressWon: null,
    })
    renderSummaryFlow('/summary?period=month')
    expect(await screen.findByText('전체 지출 기록')).toBeInTheDocument()
    expect(screen.getByText('실천 기록')).toBeInTheDocument()
    expect(screen.queryByText(/하루 평균|합계/)).not.toBeInTheDocument()
  })

  it('저장 실패 시 입력을 유지하고 다시 저장하면 주·월에 목표를 표시한다', async () => {
    vi.mocked(data.saveGoal).mockRejectedValueOnce(new Error('저장 실패'))
    const user = userEvent.setup()
    renderSummaryFlow(ROUTES.summaryGoal)
    await user.click(await screen.findByRole('radio', { name: /배달/ }))
    const input = screen.getByRole('textbox', { name: '한 달 목표 금액 · 배달' })
    await user.clear(input)
    await user.type(input, '15')
    await user.click(screen.getByRole('button', { name: '배달로 정하기' }))
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(input).toHaveValue('15')
    await user.click(screen.getByRole('button', { name: '배달로 정하기' }))
    expect(await screen.findByRole('link', { name: /배달.*8만 원.*15만 원/ })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: '배달' })).toHaveAttribute('aria-valuenow', '53')
    expect(vi.mocked(data.saveGoal).mock.lastCall?.[0]).toEqual({
      category: '배달',
      targetWon: 150_000,
    })
    await user.click(screen.getByRole('button', { name: '이번 달' }))
    expect(await screen.findByRole('link', { name: /배달.*8만 원.*15만 원/ })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: '배달' })).toHaveAttribute('aria-valuenow', '53')
  })
})
