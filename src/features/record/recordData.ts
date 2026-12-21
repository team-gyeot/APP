import { useQuery } from '@tanstack/react-query'

export const CATEGORIES = [
  { id: 'food', label: '식비' },
  { id: 'delivery', label: '배달' },
  { id: 'transport', label: '교통' },
  { id: 'gift', label: '약속·선물' },
  { id: 'household', label: '생활용품' },
  { id: 'other', label: '기타' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export type FixedCost = {
  id: string
  name: string
  amount: number
  checked: boolean
}

export type RecordData = {
  recordedDays: number
  amounts: Record<CategoryId, number>
  fixedCosts: FixedCost[]
  memo: string
}

export const MAX_AMOUNT_DIGITS = 7
export const RECORD_QUERY_KEY = ['youth-record'] as const
const STORAGE_KEY = 'gyeot:mock-record'

const WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']

export const PRESET_FIXED_COSTS = [
  { id: 'utility', name: '공과금', hint: '전기 · 수도 · 가스' },
  { id: 'heating', name: '난방비', hint: '겨울에 많이 나가요' },
  { id: 'maintenance', name: '관리비', hint: '월세와 따로 내는 경우' },
  { id: 'subscription', name: '구독료', hint: 'OTT · 음악 · 앱' },
  { id: 'insurance', name: '보험료', hint: '휴대폰 · 실손 보험' },
] as const

export function formatKoreanDate(date: Date) {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${WEEKDAYS[date.getDay()]}`
}

export function formatWon(amount: number) {
  return amount.toLocaleString('ko-KR')
}

export function formatFixedCostAmount(amount: number) {
  if (amount > 0 && amount % 10_000 === 0) {
    return `${amount / 10_000}만 원`
  }
  return `${formatWon(amount)} 원`
}

export function sumAmounts(amounts: Record<CategoryId, number>) {
  return CATEGORIES.reduce((total, category) => total + amounts[category.id], 0)
}

export function digitsToAmount(digits: string) {
  return digits ? Number(digits) : 0
}

export function appendAmountDigits(current: string, key: string) {
  if (key === 'back') return current.slice(0, -1)
  if (key === '00') {
    if (!current) return current
    const next = `${current}00`
    return next.length > MAX_AMOUNT_DIGITS ? current : next
  }
  if (!/^\d$/.test(key)) return current
  if (!current && key === '0') return current
  const next = `${current}${key}`
  return next.length > MAX_AMOUNT_DIGITS ? current : next
}

export function addAmount(current: string, delta: number) {
  const next = String(digitsToAmount(current) + delta)
  return next.length > MAX_AMOUNT_DIGITS ? current : next
}

function createMockRecord(): RecordData {
  return {
    recordedDays: 13,
    amounts: {
      food: 12_000,
      delivery: 0,
      transport: 3_000,
      gift: 8_000,
      household: 0,
      other: 0,
    },
    fixedCosts: [
      { id: 'rent', name: '월세', amount: 450_000, checked: true },
      { id: 'phone', name: '통신비', amount: 60_000, checked: true },
    ],
    memo: '친구 생일 선물 샀음',
  }
}

function readStoredRecord(): RecordData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as RecordData) : null
  } catch {
    return null
  }
}

export async function getRecordData(): Promise<RecordData> {
  return readStoredRecord() ?? createMockRecord()
}

export async function saveRecordData(data: RecordData): Promise<RecordData> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // 목 화면에서는 저장소가 없어도 현재 입력값을 유지합니다.
  }
  return data
}

export function useRecordData() {
  return useQuery({ queryKey: RECORD_QUERY_KEY, queryFn: getRecordData })
}
