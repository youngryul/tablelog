import { useNavigate } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { MemoryCard } from '../components/memory/MemoryCard'
import { EmptySky, LoadingSky } from '../components/ui/EmptySky'
import { StarShape } from '../components/ui/StarrySky'
import { useMyTimeline } from '../hooks/useMemories'
import type { Memory } from '../types/memory'

function groupByMonth(memories: Memory[]) {
  const groups = new Map<string, Memory[]>()
  for (const memory of memories) {
    const key = memory.visitDate.slice(0, 7)
    groups.set(key, [...(groups.get(key) ?? []), memory])
  }
  return [...groups.entries()]
}

function monthLabel(key: string) {
  const [year, month] = key.split('-')
  return `${year}년 ${Number(month)}월의 별`
}

export function MemoryTimelinePage() {
  const navigate = useNavigate()
  const { data: memories = [], isLoading } = useMyTimeline()
  const groups = groupByMonth(memories)

  return (
    <div className="pb-10">
      <Header
        title="추억 별자리"
        subtitle={memories.length > 0 ? `지금까지 ${memories.length}개의 별을 밤하늘에 띄웠어요` : '기록 하나가 별 하나가 돼요'}
      />

      {isLoading && <LoadingSky />}

      {!isLoading && memories.length === 0 && (
        <EmptySky
          title="아직 밤하늘이 조용해요"
          description="맛있었던 그날을 하나 남겨보세요. 첫 번째 별이 반짝 떠오를 거예요."
          action={
            <button type="button" onClick={() => navigate('/')} className="btn-lantern px-5 py-2.5 text-sm">
              지도에서 찾아보기
            </button>
          }
        />
      )}

      <div className="mx-auto max-w-2xl px-4 md:px-8">
        {groups.map(([month, items], groupIndex) => (
          <section key={month} className="mb-6">
            <h2 className="font-hand mb-3 ml-1 flex items-center gap-2 text-xl text-[var(--color-text-muted)]">
              {monthLabel(month)}
              <span className="text-sm">· {items.length}</span>
            </h2>

            {/* 점선 별자리 줄기 위에 기록 하나하나가 별로 이어진다. */}
            <ol className="relative ml-3 border-l border-dashed border-white/25 pl-6">
              {items.map((memory, index) => (
                <li
                  key={memory.id}
                  className="animate-float-up relative mb-4 last:mb-0"
                  style={{ animationDelay: `${Math.min(groupIndex * 3 + index, 10) * 60}ms` }}
                >
                  <span className="absolute top-3 -left-[2.15rem] flex h-5 w-5 items-center justify-center">
                    <StarShape
                      className="animate-twinkle star-glow h-5 w-5 text-[var(--color-accent)]"
                      style={{ '--twinkle-delay': `${index * 0.7}s`, '--twinkle-min': 0.7 } as React.CSSProperties}
                    />
                  </span>
                  <MemoryCard memory={memory} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}
