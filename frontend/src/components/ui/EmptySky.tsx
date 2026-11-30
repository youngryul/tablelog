import { STAR_PATH, StarShape } from './StarrySky'

interface EmptySkyProps {
  title: string
  description?: string
  action?: React.ReactNode
}

const EMPTY_POINTS = [
  [20, 80],
  [62, 40],
  [104, 62],
  [182, 54],
]

/** 기록이 없을 때: 빈 별자리 자리를 점선으로 그려 "앞으로 채워갈 하늘"을 보여준다. */
export function EmptySky({ title, description, action }: EmptySkyProps) {
  return (
    <div className="col-span-full flex flex-col items-center gap-3 px-6 py-14 text-center">
      <svg viewBox="0 0 200 100" className="w-52 text-[var(--color-text-muted)]" aria-hidden>
        <path
          d="M20 80 L62 40 L104 62 L146 22 L182 54"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 5"
          opacity="0.6"
        />
        {EMPTY_POINTS.map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 2"
            opacity="0.7"
          />
        ))}
        <circle cx="146" cy="22" r="14" fill="#ffd98a" opacity="0.18" />
        <path
          transform="translate(134 10)"
          d={STAR_PATH}
          fill="#ffd98a"
          className="star-glow"
        />
      </svg>
      <p className="font-hand mt-2 text-2xl text-[var(--color-text)]">{title}</p>
      {description && <p className="max-w-xs text-sm leading-relaxed text-[var(--color-text-muted)]">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

export function LoadingSky({ label = '별을 찾는 중이에요…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-[var(--color-text-muted)]">
      {[0, 1, 2].map((index) => (
        <StarShape
          key={index}
          className="animate-twinkle h-3.5 w-3.5 text-[var(--color-accent)]"
          style={{ '--twinkle-delay': `${index * 0.25}s`, '--twinkle-duration': '1.2s' } as React.CSSProperties}
        />
      ))}
      <span className="ml-1">{label}</span>
    </div>
  )
}
