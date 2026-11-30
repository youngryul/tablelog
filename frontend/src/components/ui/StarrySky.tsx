import { useMemo } from 'react'

interface Star {
  top: number
  left: number
  size: number
  delay: number
  duration: number
  min: number
}

// 렌더링마다 별 위치가 바뀌지 않도록 시드 고정 난수를 쓴다.
function seeded(seed: number) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function makeStars(count: number, seed: number): Star[] {
  const random = seeded(seed)
  return Array.from({ length: count }, () => ({
    top: random() * 100,
    left: random() * 100,
    size: random() < 0.85 ? 1 + random() * 1.4 : 2.4 + random() * 1.6,
    delay: random() * 6,
    duration: 2.4 + random() * 3.6,
    min: 0.15 + random() * 0.35,
  }))
}

const BRIGHT_STARS = [
  { top: 9, left: 14, size: 16 },
  { top: 15, left: 82, size: 13 },
  { top: 31, left: 44, size: 11 },
  { top: 47, left: 90, size: 12 },
  { top: 62, left: 8, size: 10 },
]

/** 앱 전체 뒤에 깔리는 밤하늘: 잔별, 반짝이는 큰 별, 오로라 빛, 언덕 실루엣. */
export function StarrySky({ showHill = true }: { showHill?: boolean }) {
  const stars = useMemo(() => makeStars(90, 7), [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-aurora absolute -top-1/4 left-1/4 h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(111,168,220,0.28),transparent)] blur-2xl" />
      <div
        className="animate-aurora absolute top-1/4 -left-1/4 h-[60vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(185,167,232,0.22),transparent)] blur-2xl"
        style={{ animationDelay: '-9s' }}
      />

      {stars.map((star, index) => (
        <span
          key={index}
          className="animate-twinkle absolute rounded-full bg-white"
          style={
            {
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: star.size,
              height: star.size,
              boxShadow: star.size > 2 ? '0 0 6px rgba(255,255,255,0.8)' : undefined,
              '--twinkle-delay': `${star.delay}s`,
              '--twinkle-duration': `${star.duration}s`,
              '--twinkle-min': star.min,
            } as React.CSSProperties
          }
        />
      ))}

      {BRIGHT_STARS.map((star, index) => (
        <StarShape
          key={index}
          className="animate-twinkle star-glow absolute text-[var(--color-accent)]"
          style={
            {
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: star.size,
              height: star.size,
              '--twinkle-delay': `${index * 0.9}s`,
              '--twinkle-duration': '4.2s',
              '--twinkle-min': 0.55,
            } as React.CSSProperties
          }
        />
      ))}

      {showHill && (
        <svg
          className="absolute inset-x-0 bottom-0 h-[18vh] w-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120 C 240 60, 480 60, 720 100 S 1200 150, 1440 90 L1440 200 L0 200 Z"
            fill="#2e4f54"
            opacity="0.55"
          />
          <path
            d="M0 150 C 300 110, 600 120, 860 140 S 1260 170, 1440 140 L1440 200 L0 200 Z"
            fill="#355e57"
            opacity="0.7"
          />
        </svg>
      )}
    </div>
  )
}

export const STAR_PATH =
  'M12 2.6c.4 0 .7.2.9.6l2.3 4.7 5.2.8c.9.1 1.2 1.2.6 1.8l-3.8 3.6.9 5.1c.2.9-.8 1.6-1.6 1.1L12 17.9l-4.6 2.4c-.8.5-1.8-.2-1.6-1.1l.9-5.1-3.8-3.6c-.6-.6-.3-1.7.6-1.8l5.2-.8 2.3-4.7c.2-.4.6-.6 1-.6z'

export function StarShape({
  className,
  style,
  filled = true,
}: {
  className?: string
  style?: React.CSSProperties
  filled?: boolean
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
      <path
        d={STAR_PATH}
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 1.6}
        strokeLinejoin="round"
      />
    </svg>
  )
}
