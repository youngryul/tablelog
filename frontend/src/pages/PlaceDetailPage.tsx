import { useNavigate, useParams } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { PlaceDetail } from '../components/place/PlaceDetail'
import { LoadingSky } from '../components/ui/EmptySky'
import { usePlaceDetail } from '../hooks/usePlaces'

export function PlaceDetailPage() {
  const { placeId } = useParams<{ placeId: string }>()
  const navigate = useNavigate()
  const { data: place, isLoading } = usePlaceDetail(placeId ?? null)

  return (
    <div className="pb-10">
      <Header title="별 이야기" showBack />

      {isLoading && <LoadingSky />}
      {place && <PlaceDetail place={place} onWrite={() => navigate(`/places/${place.id}/memories/new`)} />}
    </div>
  )
}
