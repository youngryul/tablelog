import type { PlaceSummary } from '../../types/place'
import { PlaceStarBadge, StatPill } from '../place/PlaceStarBadge'
import { MapSheet } from './MapSheet'

interface PlaceBottomSheetProps {
  place: PlaceSummary | null
  onClose: () => void
  onViewDetail: (placeId: string) => void
}

export function PlaceBottomSheet({ place, onClose, onViewDetail }: PlaceBottomSheetProps) {
  if (!place) return null

  return (
    <MapSheet onClose={onClose}>
      <div className="pr-8">
        <PlaceStarBadge place={place} />
        <h2 className="font-hand mt-2 text-2xl leading-tight font-bold">{place.name}</h2>
        <p className="mt-0.5 text-sm text-[var(--color-text-muted)]">{place.roadAddress ?? place.address}</p>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        <StatPill label="방문" value={`${place.myVisitCount}번`} />
        <StatPill label="남긴 추억" value={`${place.myMemoryCount}개`} />
        <StatPill label="최근" value={place.lastVisitDate?.slice(2).replaceAll('-', '.') ?? '–'} />
      </dl>

      <button type="button" onClick={() => onViewDetail(place.id)} className="btn-lantern mt-4 w-full py-3 text-sm">
        {place.myMemoryCount > 0 ? '이 별의 추억 보기' : '이 별 자세히 보기'}
      </button>
    </MapSheet>
  )
}
