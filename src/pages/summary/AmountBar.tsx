import * as styles from './SummaryPage.css.ts'

export function AmountBar({
  ratio,
  label,
  color,
}: {
  ratio: number | null
  label?: string
  color?: string
}) {
  return (
    <span
      className={styles.bar}
      aria-hidden={!label}
      role={label ? 'progressbar' : undefined}
      aria-label={label}
      aria-valuenow={label && ratio !== null ? Math.round(Math.min(1, ratio) * 100) : undefined}
    >
      {ratio !== null ? (
        <span
          className={styles.barFill}
          style={{ backgroundColor: color, width: `${Math.min(1, ratio) * 100}%` }}
        />
      ) : null}
    </span>
  )
}
