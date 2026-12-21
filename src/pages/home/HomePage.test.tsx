import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { BottomNavigation } from '@/components/layout/BottomNavigation/BottomNavigation'
import * as homeData from '@/features/home/homeData'
import { renderWithProviders } from '@/test/test-utils'
import { HomePage } from './HomePage'

function renderHome() {
  return renderWithProviders(
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/record" element={<h1>기록 화면</h1>} />
        <Route path="/summary" element={<h1>요약 화면</h1>} />
      </Routes>
      <BottomNavigation />
    </>,
  )
}

describe('HomePage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  it('shows loading and the mock mission, week and lesson after loading', async () => {
    renderHome()
    expect(screen.getByRole('status')).toHaveTextContent('홈 정보를 불러오는 중이에요')
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      '12일째 기록 중이에요',
    )
    expect(screen.getByRole('progressbar', { name: '미션 진행률' })).toHaveAttribute('value', '12')
    expect(screen.getByRole('progressbar')).toHaveAttribute('max', '28')
    expect(screen.getByLabelText('월요일 기록 완료')).toBeInTheDocument()
    expect(screen.getByLabelText('화요일 미기록')).toBeInTheDocument()
    expect(screen.getByText(/지난주 6일 기록했어요/)).toBeInTheDocument()
    expect(screen.getByText('D-2')).toBeInTheDocument()
  })

  it('keeps the fixed cost notice dismissed when revisiting home in the same month', async () => {
    const user = userEvent.setup()
    renderHome()
    await user.click(await screen.findByRole('button', { name: '해당 없음' }))
    expect(screen.queryByRole('region', { name: '빠진 고정비 안내' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '오늘 기록하기' }))
    expect(screen.getByRole('heading', { name: '기록 화면' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: '홈' }))
    expect(await screen.findByRole('button', { name: '오늘 기록하기' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: '빠진 고정비 안내' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: '요약' }))
    expect(screen.getByRole('heading', { name: '요약 화면' })).toBeInTheDocument()
  })

  it('opens the existing record route from the fixed cost notice', async () => {
    const user = userEvent.setup()
    renderHome()
    await user.click(await screen.findByRole('button', { name: '입력하기' }))
    expect(screen.getByRole('heading', { name: '기록 화면' })).toBeInTheDocument()
  })

  it('shows empty mission and lesson states when no data exists', async () => {
    const { queryClient } = renderHome()
    await screen.findByRole('button', { name: '오늘 기록하기' })
    const mock = await homeData.getHomeData()
    act(() =>
      queryClient.setQueryData(['youth-home'], {
        ...mock,
        mission: null,
        nextLessonDate: null,
        fixedCosts: [],
      }),
    )
    expect(await screen.findByText('아직 진행 중인 기록 미션이 없어요.')).toBeInTheDocument()
    expect(screen.getByText('예정된 수업이 없어요')).toBeInTheDocument()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: '빠진 고정비 안내' })).not.toBeInTheDocument()
  })

  it('shows ErrorState when loading fails and loads data after retrying', async () => {
    const user = userEvent.setup()
    const mock = await homeData.getHomeData()
    const fetchHome = vi
      .spyOn(homeData, 'getHomeData')
      .mockRejectedValueOnce(new Error('Home load failed'))
      .mockResolvedValueOnce(mock)

    renderHome()
    expect(await screen.findByRole('alert')).toHaveTextContent('문제가 발생했어요')
    await user.click(screen.getByRole('button', { name: '다시 시도' }))

    expect(await screen.findByText('D-2')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(fetchHome).toHaveBeenCalledTimes(2)
  })

  it('shows D-day on the lesson date even when the date includes time and offset', async () => {
    const mock = await homeData.getHomeData()
    vi.spyOn(homeData, 'getHomeData').mockResolvedValue({
      ...mock,
      nextLessonDate: `${homeData.localDate(new Date())}T00:00:00+09:00`,
    })

    renderHome()
    expect(await screen.findByText('오늘은 수업일이에요')).toBeInTheDocument()
    expect(screen.getByText('D-day')).toBeInTheDocument()
  })

  it.each([null, 'invalid-date', '2000-01-01'])(
    'shows no upcoming lesson when the date is %s',
    async (nextLessonDate) => {
      const mock = await homeData.getHomeData()
      vi.spyOn(homeData, 'getHomeData').mockResolvedValue({ ...mock, nextLessonDate })

      renderHome()
      expect(await screen.findByText('예정된 수업이 없어요')).toBeInTheDocument()
      expect(screen.queryByText(/^D-/)).not.toBeInTheDocument()
      expect(screen.queryByText('수업 전에 기록을 채워 보세요')).not.toBeInTheDocument()
    },
  )

  it.each([
    [2, false],
    [3, true],
  ])(
    'shows encouragement for %i recorded days last week only when eligible',
    async (days, visible) => {
      const mock = await homeData.getHomeData()
      if (!mock.mission) throw new Error('Expected a mock mission')
      vi.spyOn(homeData, 'getHomeData').mockResolvedValue({
        ...mock,
        mission: { ...mock.mission, lastWeekRecordedDays: days },
      })

      renderHome()
      await screen.findByRole('progressbar', { name: '미션 진행률' })
      const encouragement = screen.queryByText(/잘하고 있어요/)
      if (visible) {
        expect(encouragement).toBeInTheDocument()
      } else {
        expect(encouragement).not.toBeInTheDocument()
      }
    },
  )
})
