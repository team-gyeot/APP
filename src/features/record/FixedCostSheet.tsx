import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { Input } from '@/components/ui/Input/Input'
import checkIcon from '@/assets/record/check.svg'
import { PRESET_FIXED_COSTS, type FixedCost } from './recordData'
import * as styles from './FixedCostSheet.css.ts'

type DraftItem = {
  id: string
  name: string
  hint?: string
  selected: boolean
  manwon: string
}

type CustomItem = {
  id: string
  name: string
  manwon: string
}

type FixedCostSheetProps = {
  existingIds: string[]
  onClose: () => void
  onAdd: (items: FixedCost[]) => void
}

function toAmount(manwon: string) {
  const value = Number(manwon)
  return Number.isFinite(value) && value > 0 ? Math.round(value * 10_000) : 0
}

export function FixedCostSheet({ existingIds, onClose, onAdd }: FixedCostSheetProps) {
  const [items, setItems] = useState<DraftItem[]>(() =>
    PRESET_FIXED_COSTS.filter((item) => !existingIds.includes(item.id)).map((item) => ({
      ...item,
      selected: false,
      manwon: '',
    })),
  )
  const [customItems, setCustomItems] = useState<CustomItem[]>([])

  const selectedCount = useMemo(() => {
    const presetCount = items.filter((item) => item.selected && toAmount(item.manwon) > 0).length
    const customCount = customItems.filter(
      (item) => item.name.trim() && toAmount(item.manwon) > 0,
    ).length
    return presetCount + customCount
  }, [customItems, items])

  function toggleItem(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)),
    )
  }

  function updateManwon(id: string, manwon: string) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, manwon } : item)))
  }

  function handleAdd() {
    const nextItems: FixedCost[] = [
      ...items
        .filter((item) => item.selected && toAmount(item.manwon) > 0)
        .map((item) => ({
          id: item.id,
          name: item.name,
          amount: toAmount(item.manwon),
          checked: true,
        })),
      ...customItems
        .filter((item) => item.name.trim() && toAmount(item.manwon) > 0)
        .map((item) => ({
          id: item.id,
          name: item.name.trim(),
          amount: toAmount(item.manwon),
          checked: true,
        })),
    ]
    onAdd(nextItems)
  }

  return (
    <>
      <button
        type="button"
        className={styles.overlay}
        aria-label="고정비 추가 닫기"
        onClick={onClose}
      />
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="fixed-cost-sheet-title"
      >
        <div className={styles.handle} />
        <div className={styles.header}>
          <div>
            <h2 id="fixed-cost-sheet-title" className={styles.title}>
              고정비 추가
            </h2>
            <p className={styles.description}>
              매달 나가는 돈을 한 번 적어 두면 다음 달에도 들어가요
            </p>
          </div>
          <button type="button" className={styles.close} onClick={onClose}>
            닫기
          </button>
        </div>
        <h3 className={styles.sectionTitle}>자주 빠지는 고정비</h3>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <button
                type="button"
                className={styles.itemButton}
                aria-pressed={item.selected}
                onClick={() => toggleItem(item.id)}
              >
                <span className={`${styles.check} ${item.selected ? styles.checkOn : ''}`}>
                  {item.selected ? <img src={checkIcon} alt="" width={14} height={14} /> : null}
                </span>
                <span className={styles.itemText}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemHint}>{item.hint}</span>
                </span>
                {item.selected ? <span className={styles.selected}>선택</span> : null}
              </button>
              {item.selected ? (
                <div className={styles.amountRow}>
                  <span className={styles.amountLabel}>매달 약</span>
                  <label className={styles.amountField}>
                    <Input
                      className={styles.amountInput}
                      aria-label={`${item.name} 매달 금액`}
                      inputMode="decimal"
                      value={item.manwon}
                      onChange={(event) => updateManwon(item.id, event.target.value)}
                    />
                    <span className={styles.amountUnit}>만 원</span>
                  </label>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
        {customItems.length > 0 ? (
          <div className={styles.customList}>
            {customItems.map((item) => (
              <div key={item.id} className={styles.customRow}>
                <Input
                  className={styles.nameInput}
                  aria-label="직접 입력 고정비 이름"
                  inputMode="text"
                  value={item.name}
                  onChange={(event) =>
                    setCustomItems((current) =>
                      current.map((custom) =>
                        custom.id === item.id ? { ...custom, name: event.target.value } : custom,
                      ),
                    )
                  }
                />
                <label className={styles.amountField}>
                  <Input
                    className={styles.amountInput}
                    aria-label="직접 입력 고정비 금액"
                    value={item.manwon}
                    onChange={(event) =>
                      setCustomItems((current) =>
                        current.map((custom) =>
                          custom.id === item.id
                            ? { ...custom, manwon: event.target.value }
                            : custom,
                        ),
                      )
                    }
                  />
                  <span className={styles.amountUnit}>만 원</span>
                </label>
              </div>
            ))}
          </div>
        ) : null}
        <button
          type="button"
          className={styles.addCustom}
          onClick={() =>
            setCustomItems((current) => [
              ...current,
              { id: `custom-${current.length + 1}`, name: '', manwon: '' },
            ])
          }
        >
          + 직접 입력
        </button>
        <div className={styles.submit}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={selectedCount === 0}
            onClick={handleAdd}
          >
            {selectedCount}개 추가하기
          </Button>
        </div>
      </div>
    </>
  )
}
