type IconProps = { className?: string }

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export function MoonMapIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s-6.5-5.4-6.5-11A6.5 6.5 0 0 1 12 3.5a6.5 6.5 0 0 1 6.5 6.5c0 5.6-6.5 11-6.5 11z" />
      <path d="M13.6 7.6a2.8 2.8 0 1 0 0 4.8 3.4 3.4 0 0 1 0-4.8z" />
    </svg>
  )
}

export function ConstellationIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 17l5-6 4 3 5-8" strokeWidth={1.3} strokeDasharray="2 2.2" />
      <circle cx="5" cy="17" r="1.8" fill="currentColor" />
      <circle cx="10" cy="11" r="1.6" fill="currentColor" />
      <circle cx="14" cy="14" r="1.4" fill="currentColor" />
      <circle cx="19" cy="6" r="2" fill="currentColor" />
    </svg>
  )
}

export function LanternIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M9 4h6M12 2v2" />
      <rect x="7" y="6" width="10" height="13" rx="4" />
      <path d="M9 21h6" />
      <path d="M12 10.2l.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3z" fill="currentColor" strokeWidth={0.8} />
    </svg>
  )
}

export function SleepyFaceIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 11c.6.6 1.4.6 2 0M13.5 11c.6.6 1.4.6 2 0" />
      <path d="M10.5 14.6c.9.7 2.1.7 3 0" />
      <circle cx="7.6" cy="13.6" r="1" fill="#f4a7b9" stroke="none" />
      <circle cx="16.4" cy="13.6" r="1" fill="#f4a7b9" stroke="none" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </svg>
  )
}

export function PencilStarIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 20l1-4L15.5 5.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z" />
      <path d="M19 15.5l.6 1.2 1.3.2-1 .9.3 1.3-1.2-.6-1.2.6.3-1.3-1-.9 1.3-.2z" fill="currentColor" strokeWidth={0.6} />
    </svg>
  )
}

export function BackIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  )
}
