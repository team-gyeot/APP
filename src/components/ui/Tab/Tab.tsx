import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import * as styles from './Tab.css.ts'

export type TabListProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode
}

export function TabList({ className, children, ...props }: TabListProps) {
  return (
    <div className={cn(styles.list, className)} role="tablist" {...props}>
      {children}
    </div>
  )
}

export type TabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** true면 밑줄과 accent 글자 */
  selected?: boolean
  children?: ReactNode
}

export function Tab({
  selected = false,
  className,
  type = 'button',
  children,
  ...props
}: TabProps) {
  return (
    <button
      type={type}
      role="tab"
      aria-selected={selected}
      className={cn(styles.tab({ selected }), className)}
      {...props}
    >
      {children}
    </button>
  )
}
