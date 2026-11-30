import { NavLink } from 'react-router-dom'
import { StarShape } from '../ui/StarrySky'
import { NAV_TABS } from './navTabs'

export function Sidebar() {
  return (
    <aside className="glass hidden md:sticky md:top-0 md:flex md:h-screen md:w-24 md:shrink-0 md:flex-col md:items-center md:gap-2 md:rounded-none md:border-y-0 md:border-l-0 md:py-6">
      <div className="mb-4 flex flex-col items-center">
        <StarShape className="animate-twinkle star-glow h-7 w-7 text-[var(--color-accent)]" />
        <span className="font-hand mt-1 text-lg leading-none text-[var(--color-text)]">tablelog</span>
      </div>

      {NAV_TABS.map(({ to, short, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex w-[4.5rem] flex-col items-center gap-1 rounded-2xl py-3 text-xs transition-colors ${
              isActive
                ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
                : 'text-[var(--color-text-muted)] hover:bg-white/5 hover:text-[var(--color-text)]'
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
      ))}
    </aside>
  )
}
