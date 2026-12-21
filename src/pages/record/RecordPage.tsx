import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button/Button'
import { ErrorState } from '@/components/ui/ErrorState/ErrorState'
import { ROUTES } from '@/constants'
import { AmountSheet } from '@/features/record/AmountSheet'
import { FixedCostSheet } from '@/features/record/FixedCostSheet'
import {
  CATEGORIES,
  RECORD_QUERY_KEY,
  digitsToAmount,
  formatFixedCostAmount,
  formatKoreanDate,
  formatWon,
  saveRecordData,
  sumAmounts,
  useRecordData,
  type CategoryId,
  type FixedCost,
  type RecordData,
} from '@/features/record/recordData'
import checkIcon from '@/assets/record/check.svg'
import { useQueryClient } from '@tanstack/react-query'
import * as styles from './RecordPage.css.ts'

const PLACEHOLDER_COST_NAMES = ['utility', 'heating']

export function RecordPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data, isPending, isError, refetch } = useRecordData()
  const [edits, setEdits] = useState<RecordData | null>(null)
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null)
  const [amountDigits, setAmountDigits] = useState('')
  const [fixedCostSheetOpen, setFixedCostSheetOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const draft = edits ?? data ?? null

  const todayLabel = useMemo(() => formatKoreanDate(new Date()), [])
  const total = draft ? sumAmounts(draft.amounts) : 0
  const missingPreset = draft
    ? PLACEHOLDER_COST_NAMES.every((id) => !draft.fixedCosts.some((cost) => cost.id === id))
    : false

  function openCategory(categoryId: CategoryId) {
    if (!draft) return
    const amount = draft.amounts[categoryId]
    setActiveCategory(categoryId)
    setAmountDigits(amount > 0 ? String(amount) : '')
  }

  function applyCategoryAmount() {
    if (!draft || !activeCategory) return
    setEdits({
      ...draft,
      amounts: { ...draft.amounts, [activeCategory]: digitsToAmount(amountDigits) },
    })
    setActiveCategory(null)
    setAmountDigits('')
  }

  function toggleFixedCost(id: string) {
    if (!draft) return
    setEdits({
      ...draft,
      fixedCosts: draft.fixedCosts.map((cost) =>
        cost.id === id ? { ...cost, checked: !cost.checked } : cost,
      ),
    })
  }

  function addFixedCosts(items: FixedCost[]) {
    if (!draft) return
    setEdits({
      ...draft,
      fixedCosts: [...draft.fixedCosts, ...items],
    })
    setFixedCostSheetOpen(false)
  }

  async function handleSave() {
    if (!draft) return
    setSaving(true)
    try {
      const saved = await saveRecordData(draft)
      queryClient.setQueryData(RECORD_QUERY_KEY, saved)
      toast.success('오늘 기록을 저장했어요')
      navigate(ROUTES.home)
    } catch {
      toast.error('저장하지 못했어요. 다시 시도해 주세요')
    } finally {
      setSaving(false)
    }
  }

  if (isError) {
    return (
      <section className={styles.page}>
        <ErrorState onRetry={() => void refetch()} />
      </section>
    )
  }

  if (isPending || !draft) {
    return (
      <section className={styles.page} role="status">
        오늘 기록을 불러오는 중이에요.
      </section>
    )
  }

  const activeLabel = CATEGORIES.find((category) => category.id === activeCategory)?.label ?? ''

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.date}>{todayLabel}</p>
          <h1 className={styles.title}>오늘 기록</h1>
        </div>
        <p className={styles.days}>{draft.recordedDays}일째</p>
      </header>

      <section className={styles.totalCard} aria-label="오늘 쓴 돈">
        <div>
          <p className={styles.totalLabel}>오늘 쓴 돈</p>
          <p className={styles.totalAmount}>
            {formatWon(total)}
            <span className={styles.totalUnit}>원</span>
          </p>
        </div>
        <p className={styles.totalHint}>
          분류별 금액만
          <br />
          적으면 끝나요
        </p>
      </section>

      <div className={styles.tiles}>
        {CATEGORIES.map((category) => {
          const amount = draft.amounts[category.id]
          const filled = amount > 0
          return (
            <button
              key={category.id}
              type="button"
              className={styles.tile({ filled })}
              onClick={() => openCategory(category.id)}
            >
              <span className={styles.tileLabel}>{category.label}</span>
              <span className={`${styles.tileAmount} ${filled ? '' : styles.tileAmountEmpty}`}>
                {formatWon(amount)}
                <span className={styles.tileUnit}>원</span>
              </span>
            </button>
          )
        })}
      </div>

      <section className={styles.card} aria-label="이번 달 고정 지출">
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>이번 달 고정 지출</h2>
          <p className={styles.cardHint}>한 번만 적어요</p>
        </div>
        <ul className={styles.costList}>
          {draft.fixedCosts.map((cost) => (
            <li key={cost.id} className={styles.costItem}>
              <button
                type="button"
                className={styles.costToggle}
                aria-pressed={cost.checked}
                aria-label={`${cost.name} ${cost.checked ? '선택됨' : '선택 안 됨'}`}
                onClick={() => toggleFixedCost(cost.id)}
              >
                <span
                  className={`${styles.checkButton} ${cost.checked ? styles.checkButtonOn : ''}`}
                >
                  {cost.checked ? <img src={checkIcon} alt="" width={14} height={14} /> : null}
                </span>
                <span className={styles.costName}>{cost.name}</span>
                <span className={styles.costAmount}>{formatFixedCostAmount(cost.amount)}</span>
              </button>
            </li>
          ))}
          <li className={styles.costItem}>
            {missingPreset ? (
              <>
                <span className={styles.checkButton} aria-hidden="true" />
                <span className={styles.costName}>공과금·난방비</span>
              </>
            ) : (
              <span className={styles.costName} />
            )}
            <button
              type="button"
              className={styles.addCost}
              onClick={() => setFixedCostSheetOpen(true)}
            >
              + 추가
            </button>
          </li>
        </ul>
      </section>

      <section className={styles.memoCard} aria-label="메모">
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>메모</h2>
          <p className={styles.cardHint}>나만 볼 수 있어요</p>
        </div>
        <textarea
          className={styles.memoInput}
          aria-label="메모"
          rows={1}
          placeholder="메모를 적어 주세요"
          value={draft.memo}
          onChange={(event) => setEdits({ ...draft, memo: event.target.value })}
        />
      </section>

      <div className={styles.save}>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          isLoading={saving}
          onClick={() => void handleSave()}
        >
          저장하기
        </Button>
      </div>

      {activeCategory ? (
        <AmountSheet
          categoryLabel={activeLabel}
          digits={amountDigits}
          onDigitsChange={setAmountDigits}
          onClose={() => {
            setActiveCategory(null)
            setAmountDigits('')
          }}
          onComplete={applyCategoryAmount}
        />
      ) : null}

      {fixedCostSheetOpen ? (
        <FixedCostSheet
          existingIds={draft.fixedCosts.map((cost) => cost.id)}
          onClose={() => setFixedCostSheetOpen(false)}
          onAdd={addFixedCosts}
        />
      ) : null}
    </section>
  )
}
