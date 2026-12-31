import { createBrowserRouter } from 'react-router'
import { AppLayout, type RouteHandle } from '@/components/layout/AppLayout/AppLayout'
import { HomePage } from '@/pages/home/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RecordPage } from '@/pages/record/RecordPage'
import { GoalSetupPage } from '@/pages/summary/GoalSetupPage'
import { SummaryPage } from '@/pages/summary/SummaryPage'

export type { RouteHandle }

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: HomePage,
        handle: { title: '홈', flush: true } satisfies RouteHandle,
      },
      {
        path: 'record',
        Component: RecordPage,
        handle: { title: '기록' } satisfies RouteHandle,
      },
      {
        path: 'summary',
        Component: SummaryPage,
        handle: { title: '요약', flush: true } satisfies RouteHandle,
      },
      {
        path: 'summary/goal',
        Component: GoalSetupPage,
        handle: { title: '줄일 항목 정하기', hideNav: true, flush: true } satisfies RouteHandle,
      },
      {
        path: '*',
        Component: NotFoundPage,
        handle: { title: 'GYEOT', hideNav: true } satisfies RouteHandle,
      },
    ],
  },
])
