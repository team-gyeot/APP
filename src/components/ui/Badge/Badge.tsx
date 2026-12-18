import type { HTMLAttributes, ReactNode } from 'react'
import { badgeRecipe } from './Badge.css.ts'
import { cn } from '@/utils/cn'

export type BadgeTone = 'neutral' | 'outline' | 'status'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Neutral(확정) · Outline(진행) · Status(상태) */
  tone?: BadgeTone
  children?: ReactNode
}

export function Badge({ tone = 'neutral', className, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeRecipe({ tone }), className)} {...props}>
      {children}
    </span>
  )
}
