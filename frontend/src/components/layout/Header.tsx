import { useNavigate } from 'react-router-dom'
import { BackIcon } from '../ui/Icons'
import { StarShape } from '../ui/StarrySky'

interface HeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  showBack?: boolean
}

export function Header({ title, subtitle, action, showBack = false }: HeaderProps) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-gradient-to-b from-[var(--color-night-deep)]/90 to-transparent px-4 pt-4 pb-6 backdrop-blur-[2px] md:px-8">
      <div className="flex min-w-0 items-center gap-2">
        {showBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="뒤로 가기"
            className="btn-ghost h-9 w-9 shrink-0"
          >
            <BackIcon className="h-4 w-4" />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="font-hand flex items-center gap-1.5 truncate text-[1.7rem] leading-tight font-bold text-[var(--color-text)]">
            {title}
            <StarShape className="animate-twinkle h-4 w-4 shrink-0 text-[var(--color-accent)]" />
          </h1>
          {subtitle && <p className="truncate text-xs text-[var(--color-text-muted)]">{subtitle}</p>}
        </div>
      </div>
      {action}
    </header>
  )
}
