import type { MemoryImage } from '../../types/memory'

interface MemoryImageGridProps {
  images: MemoryImage[]
}

export function MemoryImageGrid({ images }: MemoryImageGridProps) {
  if (images.length === 0) return null

  const sorted = images.slice().sort((a, b) => a.sortOrder - b.sortOrder)

  return (
    <div className={`grid gap-1.5 ${sorted.length === 1 ? 'grid-cols-1' : sorted.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {sorted.map((image) => (
        <img
          key={image.id}
          src={image.imageUrl}
          alt=""
          loading="lazy"
          className={`w-full rounded-2xl object-cover ring-1 ring-white/10 ${sorted.length === 1 ? 'aspect-[4/3]' : 'aspect-square'}`}
        />
      ))}
    </div>
  )
}
