import type { Memory, PublicMemory } from '../../types/memory'
import { StarShape } from '../ui/StarrySky'
import { MemoryImageGrid } from './MemoryImageGrid'

interface MemoryCardProps {
  memory: Memory | PublicMemory
}

function isPublicMemory(memory: Memory | PublicMemory): memory is PublicMemory {
  return 'authorNickname' in memory
}

function formatVisitDate(date: string) {
  const [year, month, day] = date.split('-')
  if (!day) return date
  return `${year}. ${Number(month)}. ${Number(day)}.`
}

export function MemoryCard({ memory }: MemoryCardProps) {
  return (
    <article className="glass rounded-3xl p-4 shadow-[0_10px_30px_rgba(8,8,30,0.3)] transition-colors hover:border-[rgba(255,217,138,0.3)]">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {isPublicMemory(memory) && (
            <>
              {memory.authorProfileImageUrl ? (
                <img src={memory.authorProfileImageUrl} alt="" className="h-7 w-7 rounded-full object-cover ring-1 ring-white/20" />
              ) : (
                <span className="h-7 w-7 rounded-full bg-[var(--color-night-soft)] ring-1 ring-white/20" />
              )}
              <span className="truncate text-sm text-[var(--color-text)]">{memory.authorNickname}</span>
            </>
          )}
          <span className="font-hand text-lg leading-none text-[var(--color-accent)]">{formatVisitDate(memory.visitDate)}</span>
        </div>
        {!isPublicMemory(memory) && (
          <span className="shrink-0 rounded-full border border-[var(--color-border)] px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]">
            {memory.visibility === 'PRIVATE' ? '🔒 나만 보기' : '🌙 함께 보기'}
          </span>
        )}
      </div>

      {(memory.companion || memory.revisitYn) && (
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--color-text-muted)]">
          {memory.companion && <span>{memory.companion}와 함께</span>}
          {memory.companion && memory.revisitYn && <span aria-hidden>·</span>}
          {memory.revisitYn && (
            <span className="inline-flex items-center gap-1 text-[var(--color-blush)]">
              <StarShape className="h-3 w-3" />또 오고 싶은 곳
            </span>
          )}
        </p>
      )}

      {memory.shortComment && (
        <p className="font-hand mt-3 text-xl leading-snug text-[var(--color-text)]">“{memory.shortComment}”</p>
      )}

      <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-[var(--color-text)]/90">{memory.memoryText}</p>

      {memory.menus.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {memory.menus.map((menu) => (
            <li
              key={menu}
              className="rounded-full bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-xs text-[var(--color-accent)]"
            >
              {menu}
            </li>
          ))}
        </ul>
      )}

      {memory.images.length > 0 && (
        <div className="mt-3">
          <MemoryImageGrid images={memory.images} />
        </div>
      )}
    </article>
  )
}
