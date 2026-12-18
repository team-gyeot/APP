import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { chipRecipe } from './Chip.css.ts'
import { cn } from '@/utils/cn'

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** true면 accent 채움 */
  selected?: boolean
  children?: ReactNode
}

export function Chip({
  selected = false,
  className,
  type = 'button',
  children,
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      className={cn(chipRecipe({ selected }), className)}
      aria-pressed={selected}
      {...props}
    >
      {children}
    </button>
  )
}
