import { beforeEach, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { Toaster } from 'sonner'
import { BottomNavigation } from '@/components/layout/BottomNavigation/BottomNavigation'
import { renderWithProviders } from '@/test/test-utils'
import { RecordPage } from './RecordPage'

function renderRecord() {
  return renderWithProviders(
    <>
      <Routes>
        <Route path="/" element={<h1>홈 화면</h1>} />
        <Route path="/record" element={<RecordPage />} />
        <Route path="/summary" element={<h1>요약 화면</h1>} />
      </Routes>
      <BottomNavigation />
      <Toaster />
    </>,
    { route: '/record' },
  )
}

describe('RecordPage', () => {
  beforeEach(() => localStorage.clear())

  it('shows today total, category tiles and fixed costs', async () => {
    renderRecord()
    expect(await screen.findByRole('heading', { name: '오늘 기록' })).toBeInTheDocument()
    expect(screen.getByLabelText('오늘 쓴 돈')).toHaveTextContent('23,000')
    expect(screen.getByRole('button', { name: /식비/ })).toHaveTextContent('12,000')
    expect(screen.getByRole('button', { name: /배달/ })).toHaveTextContent('0')
    expect(screen.getByText('월세')).toBeInTheDocument()
    expect(screen.getByText('45만 원')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '+ 추가' })).toBeInTheDocument()
  })

  it('applies keypad amount to the selected category', async () => {
    const user = userEvent.setup()
    renderRecord()
    await user.click(await screen.findByRole('button', { name: /배달/ }))
    expect(screen.getByRole('dialog', { name: '배달' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '00' }))
    await user.click(screen.getByRole('button', { name: '0' }))
    await user.click(screen.getByRole('button', { name: '입력 완료' }))
    expect(screen.getByRole('button', { name: /배달/ })).toHaveTextContent('1,000')
    expect(screen.getByLabelText('오늘 쓴 돈')).toHaveTextContent('24,000')
  })

  it('discards keypad input when the sheet is closed', async () => {
    const user = userEvent.setup()
    renderRecord()
    await user.click(await screen.findByRole('button', { name: /배달/ }))
    await user.click(screen.getByRole('button', { name: '5' }))
    await user.click(screen.getByRole('button', { name: '닫기' }))
    expect(screen.getByRole('button', { name: /배달/ })).toHaveTextContent('0')
  })

  it('adds a selected fixed cost from the sheet', async () => {
    const user = userEvent.setup()
    renderRecord()
    await user.click(await screen.findByRole('button', { name: '+ 추가' }))
    await user.click(screen.getByRole('button', { name: /공과금/ }))
    await user.type(screen.getByLabelText('공과금 매달 금액'), '5')
    await user.click(screen.getByRole('button', { name: '1개 추가하기' }))
    expect(screen.getByText('공과금')).toBeInTheDocument()
    expect(screen.getByText('5만 원')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '+ 추가' })).toBeInTheDocument()
  })

  it('saves the record and returns home', async () => {
    const user = userEvent.setup()
    renderRecord()
    await user.click(await screen.findByRole('button', { name: '저장하기' }))
    expect(await screen.findByRole('heading', { name: '홈 화면' })).toBeInTheDocument()
    expect(await screen.findByText('오늘 기록을 저장했어요')).toBeInTheDocument()
  })
})
