import { NavLink } from 'react-router'
import { Home } from 'lucide-react'
import { navStyle, linkStyle, labelStyle } from './BottomNavigation.css.ts'
import { ROUTES } from '@/constants'

const items = [{ to: ROUTES.home, label: '홈', icon: Home, end: true }] as const

export function BottomNavigation() {
  return (
    <nav className={navStyle} aria-label="하단 내비게이션">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => linkStyle({ active: isActive })}
        >
          <Icon size={22} aria-hidden />
          <span className={labelStyle}>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
