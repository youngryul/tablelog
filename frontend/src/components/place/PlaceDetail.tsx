import { useState } from 'react'
import type { Place } from '../../types/place'
import { useMyMemoriesForPlace, usePublicMemoriesForPlace } from '../../hooks/useMemories'
import { MemoryCard } from '../memory/MemoryCard'
import { EmptySky, LoadingSky } from '../ui/EmptySky'
import { PencilStarIcon } from '../ui/Icons'
import { StarShape } from '../ui/StarrySky'

interface PlaceDetailProps {
  place: Place
  onWrite: () => void
}

type Tab = 'mine' | 'public'

const TABS: { value: Tab; label: string }[] = [
  { value: 'mine', label: '나의 추억' },
  { value: 'public', label: '다른 별빛들' },
]

export function PlaceDetail({ place, onWrite }: PlaceDetailProps) {
  const [tab, setTab] = useState<Tab>('mine')
  const myMemories = useMyMemoriesForPlace(place.id)
  const publicMemories = usePublicMemoriesForPlace(place.id)
  const active = tab === 'mine' ? myMemories : publicMemories
  const memories = active.data ?? []
  const myCount = myMemories.data?.length ?? 0

  return (
    <div className="mx-auto max-w-3xl px-4 md:px-8">
      <section className="glass relative overflow-hidden rounded-[2rem] p-5">
        <div
          aria-hidden
          className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(255,217,138,0.3),transparent)]"
        />
        {place.category && <p className="text-xs text-[var(--color-aurora)]">{place.category.split(' > ').pop()}</p>}
        <h2 className="font-hand mt-1 text-[2rem] leading-tight font-bold">{place.name}</h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">{place.roadAddress ?? place.address}</p>
        {place.phone && <p className="text-sm text-[var(--color-text-muted)]">{place.phone}</p>}

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
            {Array.from({ length: Math.min(Math.max(myCount, 1), 5) }, (_, index) => (
              <StarShape
                key={index}
                filled={myCount > 0}
                className={`h-4 w-4 ${myCount > 0 ? 'star-glow text-[var(--color-accent)]' : 'text-white/30'}`}
              />
            ))}
            <span className="ml-1">{myCount > 0 ? `${myCount}개의 추억이 빛나는 곳` : '아직 비어 있는 별'}</span>
          </p>
          <button type="button" onClick={onWrite} className="btn-lantern shrink-0 px-4 py-2.5 text-sm">
            <PencilStarIcon className="h-4 w-4" />
            추억 남기기
          </button>
        </div>
      </section>

      <div className="glass mt-5 flex rounded-full p-1" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={tab === item.value}
            onClick={() => setTab(item.value)}
            className={`flex-1 rounded-full py-2 text-sm transition-colors ${
              tab === item.value
                ? 'bg-[var(--color-accent)] font-bold text-[var(--color-accent-ink)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {active.isLoading && <LoadingSky />}

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {memories.map((memory) => (
          <div key={memory.id} className="animate-float-up">
            <MemoryCard memory={memory} />
          </div>
        ))}
        {!active.isLoading && memories.length === 0 && (
          <EmptySky
            title={tab === 'mine' ? '이곳의 첫 별을 띄워볼까요?' : '아직 아무도 별을 남기지 않았어요'}
            description={
              tab === 'mine' ? '누구와, 무엇을 먹었고, 어떤 기분이었는지 남겨보세요.' : '공개로 남긴 추억이 여기에 모여요.'
            }
            action={
              tab === 'mine' && (
                <button type="button" onClick={onWrite} className="btn-lantern px-5 py-2.5 text-sm">
                  첫 추억 남기기
                </button>
              )
            }
          />
        )}
      </div>
    </div>
  )
}
