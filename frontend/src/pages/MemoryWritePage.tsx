import { useNavigate, useParams } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { LoadingSky } from '../components/ui/EmptySky'
import { MemoryForm } from '../components/memory/MemoryForm'
import { usePlaceDetail } from '../hooks/usePlaces'
import { useCreateMemory } from '../hooks/useMemories'
import { memoryApi } from '../api/memoryApi'
import type { CreateMemoryRequest } from '../types/memory'

export function MemoryWritePage() {
  const { placeId } = useParams<{ placeId: string }>()
  const navigate = useNavigate()
  const { data: place } = usePlaceDetail(placeId ?? null)
  const createMemory = useCreateMemory()

  if (!placeId || !place) {
    return <LoadingSky />
  }

  const handleSubmit = async (payload: CreateMemoryRequest, images: File[]) => {
    const memory = await createMemory.mutateAsync(payload)

    if (images.length > 0) {
      await memoryApi.uploadImages(memory.id, images)
    }

    navigate(`/places/${placeId}`)
  }

  return (
    <div>
      <Header title="그날을 기록해요" subtitle="한 끼의 기억이 하나의 별이 돼요" showBack />
      <MemoryForm
        placeId={placeId}
        placeName={place.name}
        onSubmit={handleSubmit}
        isSubmitting={createMemory.isPending}
      />
    </div>
  )
}
