import type { PlaceSearchResult, PlaceSummary } from '../../types/place'
import { PencilStarIcon } from '../ui/Icons'
import { StarShape } from '../ui/StarrySky'
import { MapSheet } from './MapSheet'

interface SearchResultSheetProps {
  result: PlaceSearchResult | null
  /** 이미 내 장소로 저장돼 있으면 해당 장소 */
  savedPlace: PlaceSummary | null
  isSaving: boolean
  errorMessage: string | null
  onClose: () => void
  onSave: (result: PlaceSearchResult) => void
  onSaveAndWrite: (result: PlaceSearchResult) => void
  onViewSaved: (placeId: string) => void
}

export function SearchResultSheet({
  result,
  savedPlace,
  isSaving,
  errorMessage,
  onClose,
  onSave,
  onSaveAndWrite,
  onViewSaved,
}: SearchResultSheetProps) {
  if (!result) return null

  return (
    <MapSheet onClose={onClose}>
      <div className="pr-8">
        {result.category && (
          <p className="text-xs text-[var(--color-aurora)]">{result.category.split(' > ').pop()}</p>
        )}
        <h2 className="font-hand mt-1 text-2xl leading-tight font-bold">{result.name}</h2>
        <p className="mt-0.5 text-sm text-[var(--color-text-muted)]">{result.roadAddress || result.address}</p>
        {result.phone && <p className="mt-1 text-sm text-[var(--color-text-muted)]">{result.phone}</p>}
      </div>

      {errorMessage && <p className="mt-3 text-xs text-[var(--color-danger)]">{errorMessage}</p>}

      {savedPlace ? (
        <div className="mt-4">
          <p className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <StarShape className="h-3 w-3 text-[var(--color-accent)]" />
            이미 내 하늘에 떠 있는 별이에요.
          </p>
          <button type="button" onClick={() => onViewSaved(savedPlace.id)} className="btn-lantern mt-2 w-full py-3 text-sm">
            내 별 보러 가기
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => onSave(result)} disabled={isSaving} className="btn-ghost py-3 text-sm">
            <StarShape filled={false} className="h-4 w-4" />
            {isSaving ? '띄우는 중…' : '가고 싶은 별'}
          </button>
          <button type="button" onClick={() => onSaveAndWrite(result)} disabled={isSaving} className="btn-lantern py-3 text-sm">
            <PencilStarIcon className="h-4 w-4" />
            바로 기록하기
          </button>
        </div>
      )}
    </MapSheet>
  )
}
