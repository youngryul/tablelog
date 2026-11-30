import type { PlaceSummary } from '../../types/place'
import { getMarkerVariant } from '../map/PlaceMarker'
import { StarShape } from '../ui/StarrySky'

const VARIANT_META = {
  saved: { label: '아직 빈 별', color: '#b9a7e8', filled: false },
  visited: { label: '다녀온 별', color: '#8cc4f0', filled: true },
  favorite: { label: '가장 빛나는 별', color: '#ffd98a', filled: true },
} as const

/** 장소 상태를 별 모양으로: 기록이 쌓일수록 별이 채워지고 밝아진다. */
export function PlaceStarBadge({ place }: { place: PlaceSummary }) {
  const meta = VARIANT_META[getMarkerVariant(place)]
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]"
      style={{ color: meta.color, borderColor: `${meta.color}55`, background: `${meta.color}14` }}
    >
      <StarShape filled={meta.filled} className={`h-3 w-3 ${getMarkerVariant(place) === 'favorite' ? 'star-glow' : ''}`} />
      {meta.label}
    </span>
  )
}

export function StatPill({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white/[0.04] px-3 py-2.5">
      <dt className="text-[11px] text-[var(--color-text-muted)]">{label}</dt>
      <dd className="font-hand mt-0.5 text-xl leading-none text-[var(--color-text)]">{value}</dd>
    </div>
  )
}
