import type { MemoryVisibility } from '../../types/memory'

interface VisibilitySelectorProps {
  value: MemoryVisibility
  onChange: (value: MemoryVisibility) => void
}

const OPTIONS: { value: MemoryVisibility; icon: string; label: string; description: string }[] = [
  { value: 'PRIVATE', icon: '🔒', label: '나만 보기', description: '나만의 비밀 별자리' },
  { value: 'PUBLIC', icon: '🌙', label: '함께 보기', description: '다른 사람의 하늘에도 반짝여요' },
]

export function VisibilitySelector({ value, onChange }: VisibilitySelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2" role="radiogroup">
      {OPTIONS.map((option) => {
        const isSelected = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.value)}
            className={`rounded-2xl border px-3 py-2.5 text-left text-sm transition-colors ${
              isSelected
                ? 'border-[var(--color-accent)]/70 bg-[var(--color-accent-soft)] text-[var(--color-text)]'
                : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-white/30'
            }`}
          >
            <p className="font-bold">
              <span aria-hidden className="mr-1">
                {option.icon}
              </span>
              {option.label}
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{option.description}</p>
          </button>
        )
      })}
    </div>
  )
}
