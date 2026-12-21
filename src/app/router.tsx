import { createBrowserRouter } from 'react-router'
import { AppLayout, type RouteHandle } from '@/components/layout/AppLayout/AppLayout'
import { HomePage } from '@/pages/home/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RecordPage } from '@/pages/record/RecordPage'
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
        handle: { title: '홈' } satisfies RouteHandle,
      },
      {
        path: 'record',
        Component: RecordPage,
        handle: { title: '기록', flush: true } satisfies RouteHandle,
      },
      {
        path: 'summary',
        Component: SummaryPage,
        handle: { title: '요약' } satisfies RouteHandle,
      },
      {
        path: '*',
        Component: NotFoundPage,
        handle: { title: 'GYEOT', hideNav: true } satisfies RouteHandle,
      },
    ],
  },
])
