import { useState, type FormEvent } from 'react'
import { ChevronLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import gyeoti from '@/assets/home/gyeoti.png'
import { Button } from '@/components/ui/Button/Button'
import { ErrorState } from '@/components/ui/ErrorState/ErrorState'
import { Input } from '@/components/ui/Input/Input'
import { ROUTES } from '@/constants'
import {
  categories,
  formatWon,
  parseTarget,
  suggestedTarget,
  type Category,
} from '@/features/summary/summaryData'
import { useGoalSetup, useSaveGoal } from '@/features/summary/useSummary'
import { AmountBar } from './AmountBar'
import * as styles from './SummaryPage.css.ts'

type SetupData = NonNullable<ReturnType<typeof useGoalSetup>['data']>
const categoryParticle: Record<Category, string> = {
  식비: '식비로',
  배달: '배달로',
  '약속·선물': '약속·선물로',
  교통: '교통으로',
  기타: '기타로',
}

function GoalForm({ data }: { data: SetupData }) {
  const navigate = useNavigate()
  const save = useSaveGoal()
  const [selected, setSelected] = useState<Category | null>(data.goal?.category ?? null)
  const [target, setTarget] = useState(() => {
    if (!data.goal) return ''
    return String(data.goal.targetWon / 10_000)
  })
  const won = parseTarget(target)
  const selectedTotal = data.categoryTotals.find(({ category }) => category === selected)?.won
  const estimate = !data.canSuggest || selectedTotal === undefined ? null : selectedTotal * 2
  const maximum = data.categoryTotals[0]?.won ?? 0

  const options = [
    ...data.categoryTotals,
    ...categories
      .filter((category) => !data.categoryTotals.some((entry) => entry.category === category))
      .map((category) => ({ category, won: undefined })),
  ]

  function select(category: Category, spent?: number) {
    setSelected(category)
    const suggested = data.canSuggest && spent !== undefined ? suggestedTarget(spent) : 0
    setTarget(
      data.goal?.category === category
        ? String(data.goal.targetWon / 10_000)
        : suggested > 0
          ? String(suggested)
          : '',
    )
    save.reset()
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected || won === null || save.isPending) return

    try {
      await save.mutateAsync({ category: selected, targetWon: won })
      toast.success('줄일 항목을 정했어요')
      navigate(ROUTES.summary, { replace: true })
    } catch {
      // 실패 후에도 선택과 입력을 유지합니다.
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      {!data.categoryTotals.length ? (
        <p className={styles.muted}>최근 2주 변동 지출 기록 없음</p>
      ) : null}
      <fieldset aria-label="변동 지출 항목" className={styles.options} disabled={save.isPending}>
        {options.map(({ category, won }) => (
          <label className={styles.option} key={category}>
            <input
              className={styles.radio}
              type="radio"
              name="category"
              checked={selected === category}
              onChange={() => select(category, won)}
            />
            <strong>{category}</strong>
            <AmountBar ratio={won === undefined ? null : maximum > 0 ? won / maximum : 0} />
            <strong>{won === undefined ? '—' : formatWon(won)}</strong>
          </label>
        ))}
      </fieldset>
      {selected ? (
        <div className={styles.card}>
          <label htmlFor="goal-target">
            <strong>한 달 목표 금액 · {selected}</strong>
          </label>
          <div className={styles.inputRow}>
            <Input
              className={styles.input}
              id="goal-target"
              inputMode="numeric"
              value={target}
              disabled={save.isPending}
              aria-describedby="goal-unit"
              onChange={({ currentTarget }) =>
                setTarget(currentTarget.value.replace(/[^0-9]/g, ''))
              }
            />
            <span id="goal-unit" className={styles.muted}>
              만 원
            </span>
          </div>
          {estimate !== null && won !== null ? (
            <p className={styles.muted}>
              {selected} 한 달 예상 {formatWon(estimate)} → 목표 {formatWon(won)}
              {estimate > won ? `, ${formatWon(estimate - won)} 줄이기` : ''}
            </p>
          ) : null}
        </div>
      ) : null}
      <aside className={styles.encouragement}>
        <img src={gyeoti} width={48} height={48} alt="" />
        <div>
          <strong>하나만 정해도 충분해요</strong>
          <p className={styles.muted}>다음 수업에서 재정메이트와 같이 확인해요</p>
        </div>
      </aside>
      {save.isError ? <ErrorState /> : null}
      <div className={styles.submit}>
        <Button
          type="submit"
          size="lg"
          fullWidth
          isLoading={save.isPending}
          disabled={selected === null || won === null}
        >
          {selected ? `${categoryParticle[selected]} 정하기` : '정하기'}
        </Button>
      </div>
    </form>
  )
}

export function GoalSetupPage() {
  const { data, isPending, isError, refetch } = useGoalSetup()
  return (
    <section className={styles.page}>
      <Link className={styles.back} to={ROUTES.summary}>
        <ChevronLeft size={20} aria-hidden="true" />
        주간 요약
      </Link>
      <header>
        <h1 className={styles.heading}>줄일 항목 하나 정하기</h1>
        <p className={styles.muted}>지난 2주 동안 쓴 변동 지출이에요. 하나만 골라 보세요.</p>
      </header>
      {isPending ? (
        <p role="status" className={styles.muted}>
          불러오는 중…
        </p>
      ) : null}
      {isError ? <ErrorState onRetry={() => void refetch()} /> : null}
      {data ? <GoalForm data={data} /> : null}
    </section>
  )
}
