import { useNavigate } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { PlaceCard } from '../components/place/PlaceCard'
import { EmptySky, LoadingSky } from '../components/ui/EmptySky'
import { StarShape } from '../components/ui/StarrySky'
import { useMyPlaces } from '../hooks/usePlaces'

const PROGRESS_STARS = 10

export function SavedPlacesPage() {
  const navigate = useNavigate()
  const { data: places = [], isLoading } = useMyPlaces()

  const filled = places.filter((place) => place.myMemoryCount > 0).length
  const litStars = places.length === 0 ? 0 : Math.round((filled / places.length) * PROGRESS_STARS)

  return (
    <div className="pb-10">
      <Header title="모아둔 별" subtitle="가고 싶은 곳을 하나씩 추억으로 채워가요" />

      {isLoading && <LoadingSky />}

      {places.length > 0 && (
        <div className="mx-4 mb-5 md:mx-8">
          <div className="glass rounded-3xl px-5 py-4">
            <p className="text-sm text-[var(--color-text-muted)]">
              <span className="font-hand text-2xl text-[var(--color-accent)]">{filled}</span>
              <span className="mx-1">/</span>
              <span className="font-hand text-2xl text-[var(--color-text)]">{places.length}</span>
              <span className="ml-2">곳에 추억이 채워졌어요</span>
            </p>
            <div className="mt-2 flex gap-1.5" role="img" aria-label={`${places.length}곳 중 ${filled}곳 기록 완료`}>
              {Array.from({ length: PROGRESS_STARS }, (_, index) => {
                const isLit = index < litStars
                return (
                  <StarShape
                    key={index}
                    filled={isLit}
                    className={`h-5 w-5 ${isLit ? 'star-glow text-[var(--color-accent)]' : 'text-white/25'}`}
                  />
                )
              })}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 px-4 md:grid-cols-2 md:px-8 xl:grid-cols-3">
        {places.map((place, index) => (
          <div key={place.id} className="animate-float-up" style={{ animationDelay: `${Math.min(index, 10) * 50}ms` }}>
            <PlaceCard place={place} onClick={(placeId) => navigate(`/places/${placeId}`)} />
          </div>
        ))}
        {!isLoading && places.length === 0 && (
          <EmptySky
            title="아직 모아둔 별이 없어요"
            description="지도에서 가보고 싶은 곳을 찾아 별로 띄워두세요."
            action={
              <button type="button" onClick={() => navigate('/')} className="btn-lantern px-5 py-2.5 text-sm">
                별 찾으러 가기
              </button>
            }
          />
        )}
      </div>
    </div>
  )
}
