import { Outlet, useMatches } from 'react-router'
import { BottomNavigation } from '@/components/layout/BottomNavigation/BottomNavigation'
import { cn } from '@/utils/cn'
import {
  layoutStyle,
  layoutHideNavStyle,
  contentStyle,
  contentFlushStyle,
  contentFlushWithNavStyle,
  contentFlushNoNavStyle,
  contentFullBleedStyle,
} from './AppLayout.css.ts'

export type RouteHandle = {
  title?: string
  /** true면 BottomNavigation 숨김 */
  hideNav?: boolean
  /** true면 content 기본 패딩 제거 */
  flush?: boolean
}

export function AppLayout() {
  const matches = useMatches()
  const handles = matches.map((match) => match.handle as RouteHandle | undefined)

  const hideNav = handles.some((handle) => handle?.hideNav)
  const flush = handles.some((handle) => handle?.flush)

  const mainClassName = flush
    ? cn(contentFlushStyle, hideNav ? contentFlushNoNavStyle : contentFlushWithNavStyle)
    : cn(contentStyle, hideNav && contentFullBleedStyle)

  return (
    <div data-app-shell className={cn(layoutStyle, hideNav && layoutHideNavStyle)}>
      <main className={mainClassName}>
        <Outlet />
      </main>
      {!hideNav ? <BottomNavigation /> : null}
    </div>
  )
}
