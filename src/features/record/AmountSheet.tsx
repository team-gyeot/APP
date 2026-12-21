import { Button } from '@/components/ui/Button/Button'
import backspaceIcon from '@/assets/record/backspace.svg'
import { addAmount, appendAmountDigits, digitsToAmount, formatWon } from './recordData'
import * as styles from './AmountSheet.css.ts'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'back'] as const

type AmountSheetProps = {
  categoryLabel: string
  digits: string
  onDigitsChange: (digits: string) => void
  onClose: () => void
  onComplete: () => void
}

export function AmountSheet({
  categoryLabel,
  digits,
  onDigitsChange,
  onClose,
  onComplete,
}: AmountSheetProps) {
  const amount = digitsToAmount(digits)

  function handleComplete() {
    if (amount >= 1_000_000 && !window.confirm('100만 원이 넘어요. 맞나요?')) {
      return
    }
    onComplete()
  }

  return (
    <>
      <button
        type="button"
        className={styles.overlay}
        aria-label="금액 입력 닫기"
        onClick={onClose}
      />
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="amount-sheet-title"
      >
        <div className={styles.handle} />
        <div className={styles.header}>
          <div>
            <h2 id="amount-sheet-title" className={styles.title}>
              {categoryLabel}
            </h2>
            <p className={styles.description}>오늘 {categoryLabel}로 쓴 금액을 적어 주세요</p>
          </div>
          <button type="button" className={styles.close} onClick={onClose}>
            닫기
          </button>
        </div>
        <div className={styles.amountRow}>
          <strong className={styles.amount}>{formatWon(amount)}</strong>
          <span className={styles.unit}>원</span>
        </div>
        <div className={styles.quickRow}>
          <button
            type="button"
            className={styles.quickButton}
            onClick={() => onDigitsChange(addAmount(digits, 1_000))}
          >
            +1천
          </button>
          <button
            type="button"
            className={styles.quickButton}
            onClick={() => onDigitsChange(addAmount(digits, 5_000))}
          >
            +5천
          </button>
          <button
            type="button"
            className={styles.quickButton}
            onClick={() => onDigitsChange(addAmount(digits, 10_000))}
          >
            +1만
          </button>
          <button type="button" className={styles.quickButton} onClick={() => onDigitsChange('')}>
            0원으로
          </button>
        </div>
        <div className={styles.keypad}>
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={styles.key}
              aria-label={key === 'back' ? '지우기' : key}
              onClick={() => onDigitsChange(appendAmountDigits(digits, key))}
            >
              {key === 'back' ? <img src={backspaceIcon} alt="" width={24} height={24} /> : key}
            </button>
          ))}
        </div>
        <div className={styles.complete}>
          <Button variant="primary" size="lg" fullWidth onClick={handleComplete}>
            입력 완료
          </Button>
        </div>
      </div>
    </>
  )
}
