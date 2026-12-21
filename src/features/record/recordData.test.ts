import { describe, expect, it } from 'vitest'
import {
  addAmount,
  appendAmountDigits,
  formatFixedCostAmount,
  formatWon,
  sumAmounts,
} from './recordData'

describe('record helpers', () => {
  it('formats won and fixed cost amounts', () => {
    expect(formatWon(12000)).toBe('12,000')
    expect(formatFixedCostAmount(450_000)).toBe('45만 원')
    expect(formatFixedCostAmount(6_500)).toBe('6,500 원')
  })

  it('sums category amounts', () => {
    expect(
      sumAmounts({
        food: 12_000,
        delivery: 0,
        transport: 3_000,
        gift: 8_000,
        household: 0,
        other: 0,
      }),
    ).toBe(23_000)
  })

  it('blocks leading zero and caps keypad input at 7 digits', () => {
    expect(appendAmountDigits('', '0')).toBe('')
    expect(appendAmountDigits('12', '00')).toBe('1200')
    expect(appendAmountDigits('1234567', '8')).toBe('1234567')
    expect(appendAmountDigits('1200', 'back')).toBe('120')
    expect(addAmount('1000', 5_000)).toBe('6000')
  })
})
