import { NavLink } from 'react-router'
import homeActiveIcon from '@/assets/nav/home-active.svg'
import homeIcon from '@/assets/nav/home.svg'
import recordActiveIcon from '@/assets/nav/record-active.svg'
import recordIcon from '@/assets/nav/record.svg'
import summaryActiveIcon from '@/assets/nav/summary-active.svg'
import summaryIcon from '@/assets/nav/summary.svg'
import { ROUTES } from '@/constants'
import { iconStyle, linkStyle, navStyle } from './BottomNavigation.css.ts'

const items = [
  {
    to: ROUTES.home,
    label: '홈',
    end: true,
    activeIcon: homeActiveIcon,
    inactiveIcon: homeIcon,
  },
  {
    to: ROUTES.record,
    label: '기록',
    end: false,
    activeIcon: recordActiveIcon,
    inactiveIcon: recordIcon,
  },
  {
    to: ROUTES.summary,
    label: '요약',
    end: false,
    activeIcon: summaryActiveIcon,
    inactiveIcon: summaryIcon,
  },
] as const

export function BottomNavigation() {
  return (
    <nav className={navStyle} aria-label="하단 내비게이션">
      {items.map(({ to, label, end, activeIcon, inactiveIcon }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => linkStyle({ active: isActive })}
        >
          {({ isActive }) => (
            <>
              <img
                className={iconStyle}
                src={isActive ? activeIcon : inactiveIcon}
                alt=""
                width={24}
                height={24}
              />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
