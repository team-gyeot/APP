import { useQuery } from '@tanstack/react-query'

export type HomeData = {
  nickname: string
  mission: {
    targetDays: number
    recordedDays: number
    lastWeekRecordedDays: number
    // 월요일(0)부터 일요일(6)까지 기록을 완료한 요일
    recordedWeekdays: number[]
  } | null
  fixedCosts: string[]
  nextLessonDate: string | null
}

export function localDate(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function daysUntil(date: string, today: Date) {
  const dayMs = 24 * 60 * 60 * 1000
  return (Date.parse(date) - Date.parse(localDate(today))) / dayMs
}

export function hasMissingFixedCosts(fixedCosts: string[]) {
  return fixedCosts.length > 0 && fixedCosts.every((cost) => cost === '월세')
}

// API 계약 확정 후 이 조회 함수만 실제 API 호출로 교체합니다.
export async function getHomeData(): Promise<HomeData> {
  const nextLesson = new Date()
  nextLesson.setDate(nextLesson.getDate() + 2)

  return {
    nickname: '하늘',
    mission: {
      targetDays: 28,
      recordedDays: 12,
      lastWeekRecordedDays: 6,
      recordedWeekdays: [0],
    },
    fixedCosts: ['월세'],
    nextLessonDate: localDate(nextLesson),
  }
}

export function useHomeData() {
  return useQuery({ queryKey: ['youth-home'], queryFn: getHomeData })
}
