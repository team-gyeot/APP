import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button/Button'
import { ErrorState } from '@/components/ui/ErrorState/ErrorState'
import { ROUTES } from '@/constants'
import { daysUntil, hasMissingFixedCosts, localDate } from '@/features/home/homeData'
import { useHomeData } from '@/features/home/useHomeData'
import gyeoti from '@/assets/home/gyeoti.png'
import recordIcon from '@/assets/home/record.svg'
import warningIcon from '@/assets/home/warning.svg'
import calendarIcon from '@/assets/home/calendar.svg'
import * as styles from './HomePage.css.ts'

const weekdays = ['월', '화', '수', '목', '금', '토', '일']
const dismissalKey = 'gyeot:mock-home:fixed-cost-dismissed-month'

function readDismissedMonth() {
  try {
    return localStorage.getItem(dismissalKey)
  } catch {
    return null
  }
}

export function HomePage() {
  const navigate = useNavigate()
  const { data, isPending, isError, refetch } = useHomeData()
  const [dismissedMonth, setDismissedMonth] = useState(readDismissedMonth)
  const today = new Date()
  const month = localDate(today).slice(0, 7)

  function dismissFixedCostNotice() {
    setDismissedMonth(month)
    // 목 화면의 월별 숨김만 브라우저에 보관합니다.
    try {
      localStorage.setItem(dismissalKey, month)
    } catch {
      // 저장소 사용이 불가능해도 현재 화면에서는 숨김 처리합니다.
    }
  }

  if (isPending) {
    return (
      <section className={styles.page} role="status">
        홈 정보를 불러오는 중이에요.
      </section>
    )
  }

  if (isError) {
    return (
      <section className={styles.page}>
        <ErrorState onRetry={() => void refetch()} />
      </section>
    )
  }

  const { nickname, mission, fixedCosts, nextLessonDate } = data
  const lessonDays = daysUntil(nextLessonDate, today)

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>한 달 기록 미션 · 시범 운영</p>
          <h1 className={styles.greeting}>
            {nickname}님,
            <br />
            {mission ? `${mission.recordedDays}일째 기록 중이에요` : '오늘도 기록을 시작해 봐요'}
          </h1>
        </div>
        <img className={styles.mascot} src={gyeoti} alt="" width={78} height={78} />
      </header>

      <section className={styles.missionCard} aria-label="한 달 기록 미션">
        <h2 className={styles.missionTitle}>한 달 기록 미션</h2>
        {mission ? (
          <>
            <div className={styles.missionStats}>
              <p className={styles.count}>
                <strong className={styles.recordedCount}>{mission.recordedDays}</strong> /{' '}
                {mission.targetDays}일
              </p>
              {mission.lastWeekRecordedDays >= 3 && (
                <p className={styles.encouragement}>
                  지난주 {mission.lastWeekRecordedDays}일 기록했어요
                  <br />
                  잘하고 있어요
                </p>
              )}
            </div>
            <progress
              className={styles.progress}
              aria-label="미션 진행률"
              value={mission.recordedDays}
              max={mission.targetDays}
            />
            <ul className={styles.week} aria-label="이번 주 기록 상태">
              {weekdays.map((day, index) => {
                const recorded = mission.recordedWeekdays.includes(index)
                return (
                  <li
                    key={day}
                    className={styles.weekday({ recorded })}
                    aria-label={`${day}요일 ${recorded ? '기록 완료' : '미기록'}`}
                  >
                    {day}
                  </li>
                )
              })}
            </ul>
          </>
        ) : (
          <p className={styles.emptyMission}>아직 진행 중인 기록 미션이 없어요.</p>
        )}
        <Button variant="inverse" size="card" fullWidth onClick={() => navigate(ROUTES.record)}>
          <img src={recordIcon} alt="" width={18} height={18} />
          오늘 기록하기
        </Button>
      </section>

      {hasMissingFixedCosts(fixedCosts) && dismissedMonth !== month && (
        <section className={styles.card} aria-label="빠진 고정비 안내">
          <h2 className={styles.cardTitle}>
            <img src={warningIcon} alt="" width={18} height={18} />
            빠진 고정비가 있을 수 있어요
          </h2>
          <p className={styles.description}>월세는 있는데 공과금·난방비가 없어요</p>
          <div className={styles.actions}>
            <Button
              variant="bordered"
              size="compact"
              fullWidth
              onClick={() => {
                navigate(ROUTES.record)
                toast.info('고정비 추가 시트는 준비 중이에요.')
              }}
            >
              입력하기
            </Button>
            <Button variant="muted" size="compact" fullWidth onClick={dismissFixedCostNotice}>
              해당 없음
            </Button>
          </div>
        </section>
      )}

      <section className={styles.lessonCard} aria-label="다음 수업 안내">
        <img src={calendarIcon} alt="" width={22} height={22} />
        <div className={styles.lessonText}>
          <h2 className={styles.cardTitle}>
            {lessonDays === null || lessonDays < 0
              ? '예정된 수업이 없어요'
              : lessonDays === 0
                ? '오늘은 수업일이에요'
                : `다음 수업까지 ${lessonDays}일`}
          </h2>
          {lessonDays !== null && lessonDays >= 0 && (
            <p className={styles.description}>수업 전에 기록을 채워 보세요</p>
          )}
        </div>
        {lessonDays !== null && lessonDays >= 0 && (
          <strong className={styles.dday}>{lessonDays === 0 ? 'D-day' : `D-${lessonDays}`}</strong>
        )}
      </section>
    </section>
  )
}
