import { NavLink } from 'react-router-dom'
import { NAV_TABS } from './navTabs'

export function BottomNavigation() {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <ul className="glass-strong mx-auto flex max-w-md justify-around rounded-full px-2 py-1.5 shadow-[0_8px_30px_rgba(8,8,30,0.45)]">
        {NAV_TABS.map(({ to, short, Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-0.5 rounded-full py-1.5 text-[11px] transition-colors ${
                  isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`h-6 w-6 ${isActive ? 'star-glow' : ''}`} />
                  {short}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
