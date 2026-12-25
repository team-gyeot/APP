import { Link, useSearchParams } from 'react-router'
import gyeoti from '@/assets/home/gyeoti.png'
import { Chip } from '@/components/ui/Chip/Chip'
import { ErrorState } from '@/components/ui/ErrorState/ErrorState'
import { ROUTES } from '@/constants'
import { formatDate, formatWon, type Period } from '@/features/summary/summaryData'
import { useSummary } from '@/features/summary/useSummary'
import { colors } from '@/styles/colors.css.ts'
import { AmountBar } from './AmountBar'
import * as styles from './SummaryPage.css.ts'

type Summary = NonNullable<ReturnType<typeof useSummary>['data']>
const chartColors = [
  colors.brand.accent,
  colors.primary[600],
  colors.primary[400],
  colors.primary[300],
  colors.primary[200],
]

function SpendingDonut({ summary, weekly }: { summary: Summary; weekly: boolean }) {
  const total = weekly ? summary.variableWon : summary.totalWon
  if (!total) return null
  const segments = weekly
    ? summary.categoryTotals.map(({ won }, index) => ({ won, color: chartColors[index] }))
    : [
        { won: summary.fixedWon ?? 0, color: colors.brand.accent },
        { won: summary.variableWon, color: colors.brand.chipLine },
      ]
  const { stops } = segments.reduce(
    ({ offset, stops }, { won, color }) => {
      const end = offset + (won / total) * 100
      return { offset: end, stops: [...stops, `${color} ${offset}% ${end}%`] }
    },
    { offset: 0, stops: [] as string[] },
  )
  return (
    <div
      className={styles.donut}
      style={{ background: `conic-gradient(${stops.join(',')})` }}
      aria-hidden="true"
    >
      <span className={styles.donutCenter}>
        {!weekly ? <span>합계</span> : null}
        {formatWon(total)}
      </span>
    </div>
  )
}

function SpendingCard({ summary, period }: { summary: Summary; period: Period }) {
  const weekly = period === 'week'
  return (
    <section className={styles.moneyCard} aria-label="지출 요약">
      <SpendingDonut summary={summary} weekly={weekly} />
      <div className={styles.amounts}>
        <div className={styles.spread}>
          <span>
            {!weekly && summary.totalWon !== null ? (
              <span className={styles.legend} style={{ background: colors.brand.chipLine }} />
            ) : null}
            {weekly ? '주간 변동 지출' : '변동 지출'}
          </span>
          <strong>{summary.fullRecordDays > 0 ? formatWon(summary.variableWon) : '—'}</strong>
        </div>
        <div className={styles.spread}>
          <span>
            {!weekly && summary.totalWon !== null ? (
              <span className={styles.legend} style={{ background: colors.brand.accent }} />
            ) : null}
            {Number(summary.fixedMonth.slice(5))}월 고정 지출
          </span>
          <strong>{summary.fixedWon === null ? '—' : formatWon(summary.fixedWon)}</strong>
        </div>
        {weekly && summary.changeWon !== null && summary.changeWon > 0 ? (
          <p className={styles.muted}>
            변동 지출이 지난주보다 {formatWon(summary.changeWon)} 줄었어요
          </p>
        ) : null}
        {!weekly && summary.fullRecordDays > 0 && summary.goalOnlyRecordDays === 0 ? (
          <p className={styles.muted}>
            이번 달 하루 평균 변동 지출은 약{' '}
            {formatWon(Math.round(summary.variableWon / summary.days.length / 1000) * 1000)}이에요
          </p>
        ) : null}
      </div>
    </section>
  )
}

function CategoryCard({ totals, weekly }: { totals: Summary['categoryTotals']; weekly: boolean }) {
  const maximum = totals[0]?.won ?? 0
  return (
    <section className={styles.card}>
      <h2 className={styles.cardHeading}>어디에 썼을까요</h2>
      {totals.length === 0 ? (
        <p className={styles.muted}>전체 지출 기록 없음</p>
      ) : (
        <ul className={styles.categoryList}>
          {totals.map(({ category, won }, index) => (
            <li className={styles.categoryRow} key={category}>
              <span>{category}</span>
              <AmountBar
                color={weekly ? chartColors[index] : undefined}
                ratio={maximum > 0 ? won / maximum : 0}
              />
              <strong>{formatWon(won)}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function RecordedDays({ summary, weekly }: { summary: Summary; weekly: boolean }) {
  const missing = summary.days.filter(({ recorded }) => !recorded)
  return (
    <section className={styles.card}>
      <div className={styles.spread}>
        <h2 className={styles.cardHeading}>{weekly ? '이번 주' : '이번 달'} 기록한 날</h2>
        {summary.goalOnlyRecordDays === 0 ? (
          <strong>
            {summary.fullRecordDays} / {summary.days.length}일
          </strong>
        ) : null}
      </div>
      {summary.goalOnlyRecordDays === 0 ? (
        <>
          <div className={styles.days} aria-hidden="true">
            {summary.days.map(({ date, recorded }) => (
              <span key={date} className={styles.day} data-recorded={recorded} />
            ))}
          </div>
          {missing.length > 0 ? (
            <p className={styles.muted}>
              {missing.map(({ date }) => Number(date.slice(8))).join(', ')}일은 기록이 비어 있어요
            </p>
          ) : null}
        </>
      ) : (
        <dl>
          <div className={styles.spread}>
            <dt>전체 지출 기록</dt>
            <dd>{summary.fullRecordDays}일</dd>
          </div>
          <div className={styles.spread}>
            <dt>실천 기록</dt>
            <dd>{summary.goalOnlyRecordDays}일</dd>
          </div>
        </dl>
      )}
    </section>
  )
}

function GoalCard({ summary }: { summary: Summary }) {
  const { goal, goalProgressWon } = summary
  return (
    <Link className={styles.cardLink} to={ROUTES.summaryGoal}>
      {goal ? (
        <>
          <div className={styles.spread}>
            <strong>내가 정한 줄일 항목 · {goal.category}</strong>
            <span>
              {goalProgressWon === null ? '목표 ' : `${formatWon(goalProgressWon)} / `}
              {formatWon(goal.targetWon)}
            </span>
          </div>
          <AmountBar
            label={goal.category}
            ratio={goalProgressWon === null ? null : goalProgressWon / goal.targetWon}
          />
        </>
      ) : (
        <strong>줄일 항목을 정해 보세요</strong>
      )}
    </Link>
  )
}

export function SummaryPage() {
  const [params, setParams] = useSearchParams()
  const period = params.get('period') === 'month' ? 'month' : 'week'
  const { data, isPending, isError, refetch } = useSummary(period)
  const title = data
    ? period === 'week'
      ? `${data.weekNumber}주 차 요약`
      : `${Number(data.start.slice(5, 7))}월 요약`
    : period === 'week'
      ? '주간 요약'
      : '이번 달 요약'

  return (
    <section className={styles.page}>
      <header>
        {data ? (
          <p className={styles.muted}>
            {formatDate(data.start)} ~ {formatDate(data.end)}
          </p>
        ) : null}
        <h1 className={styles.heading}>{title}</h1>
      </header>
      <div className={styles.tabs} role="group" aria-label="요약 기간">
        <Chip className={styles.touch} selected={period === 'week'} onClick={() => setParams({})}>
          이번 주
        </Chip>
        <Chip
          className={styles.touch}
          selected={period === 'month'}
          onClick={() => setParams({ period: 'month' })}
        >
          이번 달
        </Chip>
      </div>
      {isPending ? (
        <p role="status" className={styles.muted}>
          불러오는 중…
        </p>
      ) : null}
      {isError ? <ErrorState onRetry={() => void refetch()} /> : null}
      {data ? (
        <>
          <SpendingCard summary={data} period={period} />
          {data.fullRecordDays > 0 || !data.goalOnlyRecordDays ? (
            <CategoryCard totals={data.categoryTotals} weekly={period === 'week'} />
          ) : null}
          {period === 'month' || data.goalOnlyRecordDays > 0 ? (
            <RecordedDays summary={data} weekly={period === 'week'} />
          ) : null}
          {period === 'week' && data.decrease ? (
            <aside className={styles.encouragement}>
              <img src={gyeoti} width={48} height={48} alt="" />
              <div>
                <strong>
                  {data.decrease.category}
                  {['식비', '기타'].includes(data.decrease.category) ? '를' : '을'} 지난주보다{' '}
                  {formatWon(data.decrease.won)} 덜 썼어요
                </strong>
                <p className={styles.muted}>이번 주도 꾸준히 기록했어요</p>
              </div>
            </aside>
          ) : null}
          <GoalCard summary={data} />
        </>
      ) : null}
    </section>
  )
}
