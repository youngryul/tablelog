import { CloseIcon } from '../ui/Icons'

interface MapSheetProps {
  onClose: () => void
  children: React.ReactNode
}

/** 지도 위에 뜨는 시트: 모바일은 하단 카드, 데스크톱은 오른쪽 패널. */
export function MapSheet({ onClose, children }: MapSheetProps) {
  return (
    <div
      className="glass-strong animate-float-up fixed inset-x-3 bottom-[5.5rem] z-30 mx-auto max-w-md rounded-[1.75rem] p-5 shadow-[0_20px_60px_rgba(8,8,30,0.55)]
        md:absolute md:inset-x-auto md:top-5 md:right-5 md:bottom-auto md:mx-0 md:w-96 md:max-w-none"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--color-text)]"
        aria-label="닫기"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
      {children}
    </div>
  )
}
