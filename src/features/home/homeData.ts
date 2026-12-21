import { z } from 'zod'

const lessonDateSchema = z.union([z.iso.date(), z.iso.datetime({ offset: true, local: true })])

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
  const year = String(date.getFullYear()).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function daysUntil(date: string | null, today: Date): number | null {
  const parsed = lessonDateSchema.safeParse(date)
  if (!parsed.success || !Number.isFinite(today.getTime())) return null

  // 수업일은 입력값의 달력 날짜를 유지하고, 시각과 시간대 차이는 일수 계산에서 제외합니다.
  const dayMs = 24 * 60 * 60 * 1000
  const lessonDay = Date.parse(parsed.data.slice(0, 10))
  const todayDay = Date.parse(localDate(today))
  return Number.isFinite(todayDay) ? (lessonDay - todayDay) / dayMs : null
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
