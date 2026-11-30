import { useState } from 'react'
import type { PlaceSearchResult } from '../../types/place'
import { placeApi } from '../../api/placeApi'
import { CloseIcon, SearchIcon } from '../ui/Icons'

interface PlaceSearchProps {
  results: PlaceSearchResult[]
  onResultsChange: (results: PlaceSearchResult[]) => void
  onSelect: (result: PlaceSearchResult) => void
}

export function PlaceSearch({ results, onResultsChange, onSelect }: PlaceSearchProps) {
  const [keyword, setKeyword] = useState('')
  const [isListOpen, setIsListOpen] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!keyword.trim()) return
    setIsSearching(true)
    setErrorMessage(null)
    try {
      const data = await placeApi.search(keyword.trim())
      onResultsChange(data)
      setIsListOpen(true)
      if (data.length === 0) setErrorMessage('이 하늘엔 아직 그런 곳이 없나 봐요. 다른 이름으로 찾아볼까요?')
    } catch {
      setErrorMessage('장소 검색에 실패했어요. 잠시 후 다시 시도해 주세요.')
    } finally {
      setIsSearching(false)
    }
  }

  const handleClear = () => {
    setKeyword('')
    setErrorMessage(null)
    setIsListOpen(false)
    onResultsChange([])
  }

  return (
    <div className="absolute inset-x-3 top-3 z-20 md:inset-x-auto md:top-5 md:left-5 md:w-96">
      <div className="glass-strong flex items-center gap-2 rounded-full py-1.5 pr-1.5 pl-4 shadow-[0_8px_30px_rgba(8,8,30,0.45)]">
        <SearchIcon className="h-4 w-4 shrink-0 text-[var(--color-text-muted)]" />
        <input
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && handleSearch()}
          onFocus={() => results.length > 0 && setIsListOpen(true)}
          placeholder="오늘은 어떤 별을 찾아볼까요?"
          className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)]/80"
        />
        {(keyword || results.length > 0) && (
          <button
            type="button"
            onClick={handleClear}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            aria-label="검색 지우기"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
        <button type="button" onClick={handleSearch} disabled={isSearching} className="btn-lantern px-4 py-2 text-xs">
          {isSearching ? '찾는 중' : '찾기'}
        </button>
      </div>

      {errorMessage && (
        <p className="glass-strong mt-2 rounded-2xl px-4 py-2.5 text-xs text-[var(--color-text-muted)]">{errorMessage}</p>
      )}

      {isListOpen && results.length > 0 && (
        <ul className="glass-strong mt-2 max-h-72 overflow-y-auto rounded-3xl p-1.5 shadow-[0_8px_30px_rgba(8,8,30,0.45)]">
          {results.map((result, index) => (
            <li key={result.externalPlaceId}>
              <button
                type="button"
                onClick={() => {
                  onSelect(result)
                  setIsListOpen(false)
                }}
                className="flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-accent-soft)]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent)] text-[11px] font-bold text-[var(--color-accent)]">
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-medium text-[var(--color-text)]">{result.name}</span>
                  <span className="block truncate text-xs text-[var(--color-text-muted)]">{result.roadAddress}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
