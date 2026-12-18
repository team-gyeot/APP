import type { InputHTMLAttributes } from 'react'
import { inputStyle } from './Input.css.ts'
import { cn } from '@/utils/cn'

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/** 금액 입력칸. 숫자는 오른쪽 정렬이고, 단위는 칸 밖에 둔다. */
export function Input({ className, inputMode = 'decimal', ...props }: InputProps) {
  return (
    <input type="text" inputMode={inputMode} className={cn(inputStyle, className)} {...props} />
  )
}
