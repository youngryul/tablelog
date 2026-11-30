import { useState } from 'react'
import type { CreateMemoryRequest, MemoryVisibility } from '../../types/memory'
import { VisibilitySelector } from './VisibilitySelector'
import { StarShape } from '../ui/StarrySky'

interface MemoryFormProps {
  placeId: string
  placeName: string
  onSubmit: (payload: CreateMemoryRequest, images: File[]) => Promise<void>
  isSubmitting: boolean
}

export function MemoryForm({ placeId, placeName, onSubmit, isSubmitting }: MemoryFormProps) {
  const [visitDate, setVisitDate] = useState('')
  const [memoryText, setMemoryText] = useState('')
  const [shortComment, setShortComment] = useState('')
  const [companion, setCompanion] = useState('')
  const [menuInput, setMenuInput] = useState('')
  const [visibility, setVisibility] = useState<MemoryVisibility>('PRIVATE')
  const [revisitYn, setRevisitYn] = useState<boolean | null>(null)
  const [images, setImages] = useState<File[]>([])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!visitDate || !memoryText) return

    const menus = menuInput
      .split(',')
      .map((menu) => menu.trim())
      .filter((menu) => menu.length > 0)

    await onSubmit(
      {
        placeId,
        visitDate,
        memoryText,
        shortComment: shortComment || undefined,
        companion: companion || undefined,
        visibility,
        revisitYn: revisitYn ?? undefined,
        menus,
      },
      images,
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-lg flex-col gap-5 px-4 pb-6 md:px-8">
      <div className="glass relative overflow-hidden rounded-[2rem] px-5 py-4">
        <div
          aria-hidden
          className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-[radial-gradient(closest-side,rgba(255,217,138,0.3),transparent)]"
        />
        <p className="text-xs text-[var(--color-text-muted)]">오늘 띄울 별</p>
        <p className="font-hand mt-0.5 text-[1.7rem] leading-tight font-bold text-[var(--color-text)]">{placeName}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="visitDate" className="field-label">
            언제 다녀왔나요? <span className="text-[var(--color-accent)]">*</span>
          </label>
          <input
            id="visitDate"
            type="date"
            value={visitDate}
            onChange={(event) => setVisitDate(event.target.value)}
            required
            className="input-night mt-1.5"
          />
        </div>
        <div>
          <label htmlFor="companion" className="field-label">
            누구와 함께?
          </label>
          <input
            id="companion"
            value={companion}
            onChange={(event) => setCompanion(event.target.value)}
            placeholder="혼자, 친구, 가족…"
            className="input-night mt-1.5"
          />
        </div>
      </div>

      <div>
        <label htmlFor="menu" className="field-label">
          무엇을 먹었나요? <span className="text-[11px] opacity-70">(쉼표로 구분)</span>
        </label>
        <input
          id="menu"
          value={menuInput}
          onChange={(event) => setMenuInput(event.target.value)}
          placeholder="라구 파스타, 뇨끼"
          className="input-night mt-1.5"
        />
      </div>

      <div>
        <label htmlFor="memoryText" className="field-label">
          그날의 이야기 <span className="text-[var(--color-accent)]">*</span>
        </label>
        <textarea
          id="memoryText"
          value={memoryText}
          onChange={(event) => setMemoryText(event.target.value)}
          required
          rows={6}
          placeholder="창가 자리에 앉아 노을을 보며 먹었던 파스타. 다음엔 꼭 디저트까지 먹어야지."
          className="input-night mt-1.5 resize-none bg-[linear-gradient(transparent_calc(1.75rem-1px),rgba(255,255,255,0.06)_1px)] bg-[length:100%_1.75rem] leading-7"
        />
      </div>

      <div>
        <label htmlFor="shortComment" className="field-label">
          한 줄로 남긴다면
        </label>
        <input
          id="shortComment"
          value={shortComment}
          onChange={(event) => setShortComment(event.target.value)}
          placeholder="별 다섯 개짜리 저녁"
          className="input-night font-hand mt-1.5 text-lg"
        />
      </div>

      <label
        htmlFor="revisitYn"
        className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
          revisitYn ? 'border-[var(--color-blush)]/60 bg-[var(--color-blush)]/10 text-[var(--color-text)]' : 'border-[var(--color-border)] text-[var(--color-text-muted)]'
        }`}
      >
        <input
          id="revisitYn"
          type="checkbox"
          checked={revisitYn ?? false}
          onChange={(event) => setRevisitYn(event.target.checked)}
          className="sr-only"
        />
        <StarShape filled={revisitYn ?? false} className={`h-5 w-5 ${revisitYn ? 'text-[var(--color-blush)]' : ''}`} />
        또 오고 싶은 곳이에요
      </label>

      <div>
        <span className="field-label">그날의 사진</span>
        <label
          htmlFor="images"
          className="mt-1.5 flex cursor-pointer flex-col items-center gap-1 rounded-2xl border border-dashed border-white/25 px-4 py-5 text-center text-sm text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)]/60 hover:text-[var(--color-text)]"
        >
          <span className="text-2xl" aria-hidden>
            📷
          </span>
          {images.length > 0 ? `${images.length}장의 사진을 골랐어요` : '눌러서 사진 고르기 (jpg, png, webp)'}
        </label>
        <input
          id="images"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={(event) => setImages(Array.from(event.target.files ?? []))}
          className="sr-only"
        />
      </div>

      <div>
        <span className="field-label">누구에게 보여줄까요?</span>
        <div className="mt-1.5">
          <VisibilitySelector value={visibility} onChange={setVisibility} />
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-lantern mt-2 py-3.5 text-base">
        <StarShape className="h-4 w-4" />
        {isSubmitting ? '별을 띄우는 중…' : '밤하늘에 별 띄우기'}
      </button>
    </form>
  )
}
