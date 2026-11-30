import type { PlaceSummary } from '../../types/place'
import { PlaceStarBadge } from './PlaceStarBadge'

interface PlaceCardProps {
  place: PlaceSummary
  onClick: (placeId: string) => void
}

export function PlaceCard({ place, onClick }: PlaceCardProps) {
  const hasMemory = place.myMemoryCount > 0

  return (
    <button
      type="button"
      onClick={() => onClick(place.id)}
      className={`glass group w-full rounded-3xl p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[rgba(255,217,138,0.35)] ${
        hasMemory ? '' : 'border-dashed'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-hand text-xl leading-tight font-bold text-[var(--color-text)]">{place.name}</p>
        <PlaceStarBadge place={place} />
      </div>
      <p className="mt-1 truncate text-sm text-[var(--color-text-muted)]">{place.roadAddress ?? place.address}</p>
      <p className="mt-3 text-xs text-[var(--color-text-muted)]">
        {hasMemory ? (
          <>
            방문 <span className="text-[var(--color-text)]">{place.myVisitCount}</span>번 · 추억{' '}
            <span className="text-[var(--color-accent)]">{place.myMemoryCount}</span>개
          </>
        ) : (
          <span className="transition-colors group-hover:text-[var(--color-accent)]">아직 빈 별이에요 · 추억을 남겨 채워주세요</span>
        )}
      </p>
    </button>
  )
}
