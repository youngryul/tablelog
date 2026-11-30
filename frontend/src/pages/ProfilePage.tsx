import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Header } from '../components/layout/Header'
import { SleepyFaceIcon } from '../components/ui/Icons'
import { StarShape } from '../components/ui/StarrySky'
import { StatPill } from '../components/place/PlaceStarBadge'
import { userApi } from '../api/userApi'
import { supabase } from '../lib/supabase'
import { useMyPlaces } from '../hooks/usePlaces'
import { useMyTimeline } from '../hooks/useMemories'

// 추억 수만큼 하나씩 불이 켜지는 나만의 별자리 (12칸, 다 채우면 다시 처음부터 한 바퀴 더)
const CONSTELLATION = [
  [18, 70], [42, 52], [64, 62], [88, 38], [112, 46], [134, 24],
  [158, 36], [176, 60], [200, 50], [222, 72], [246, 58], [270, 34],
]

function MyConstellation({ count }: { count: number }) {
  const lit = count === 0 ? 0 : ((count - 1) % CONSTELLATION.length) + 1
  const round = Math.floor(Math.max(count - 1, 0) / CONSTELLATION.length) + 1
  const path = CONSTELLATION.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`).join(' ')
  const litPath = CONSTELLATION.slice(0, lit)
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ')

  return (
    <div className="glass rounded-3xl p-5">
      <div className="flex items-baseline justify-between">
        <p className="font-hand text-xl">나의 별자리</p>
        <p className="text-xs text-[var(--color-text-muted)]">
          {round > 1 ? `${round}번째 별자리 · ` : ''}
          {lit}/{CONSTELLATION.length}
        </p>
      </div>
      <svg viewBox="0 0 288 96" className="mt-2 w-full" aria-label={`추억 ${count}개로 별자리 ${lit}칸이 밝혀졌어요`} role="img">
        <path d={path} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3 4" />
        {lit > 1 && <path d={litPath} fill="none" stroke="#ffd98a" strokeWidth="1.2" opacity="0.7" />}
        {CONSTELLATION.map(([x, y], index) =>
          index < lit ? (
            <g key={index} className="star-glow" style={{ color: '#ffd98a' }}>
              <circle cx={x} cy={y} r="4" fill="#ffd98a" />
            </g>
          ) : (
            <circle key={index} cx={x} cy={y} r="3" fill="none" stroke="rgba(255,255,255,0.35)" strokeDasharray="1.5 1.5" />
          ),
        )}
      </svg>
      <p className="mt-1 text-xs text-[var(--color-text-muted)]">
        {count === 0 ? '첫 추억을 남기면 첫 번째 별에 불이 켜져요.' : `다음 별까지 추억 1개! 한 칸씩 하늘을 채워가요.`}
      </p>
    </div>
  )
}

export function ProfilePage() {
  const queryClient = useQueryClient()
  const { data: profile } = useQuery({ queryKey: ['profile', 'me'], queryFn: userApi.getMyProfile })
  const { data: places = [] } = useMyPlaces()
  const { data: memories = [] } = useMyTimeline()
  const [nickname, setNickname] = useState('')

  const updateProfile = useMutation({
    mutationFn: () => userApi.updateMyProfile({ nickname }),
    onSuccess: () => {
      setNickname('')
      return queryClient.invalidateQueries({ queryKey: ['profile', 'me'] })
    },
  })

  const favoriteCount = places.filter((place) => place.status === 'FAVORITE').length

  return (
    <div className="pb-10">
      <Header title="나의 하늘" />

      <div className="mx-auto flex max-w-md flex-col gap-4 px-4">
        <div className="flex flex-col items-center gap-3 pt-2 pb-2">
          <div className="relative">
            <div aria-hidden className="absolute -inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(255,217,138,0.35),transparent)]" />
            {profile?.profileImageUrl ? (
              <img
                src={profile.profileImageUrl}
                alt=""
                className="relative h-24 w-24 rounded-full object-cover ring-2 ring-[var(--color-accent)]/70"
              />
            ) : (
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-night-soft)] ring-2 ring-[var(--color-accent)]/70">
                <SleepyFaceIcon className="h-14 w-14 text-[var(--color-text)]" />
              </div>
            )}
            <StarShape className="animate-twinkle star-glow absolute -top-1 -right-1 h-6 w-6 text-[var(--color-accent)]" />
          </div>
          <p className="font-hand text-3xl font-bold">{profile?.nickname ?? '별지기'}</p>
        </div>

        <dl className="grid grid-cols-3 gap-2 text-center">
          <StatPill label="모아둔 별" value={places.length} />
          <StatPill label="남긴 추억" value={memories.length} />
          <StatPill label="최애 별" value={favoriteCount} />
        </dl>

        <MyConstellation count={memories.length} />

        <div className="glass flex flex-col gap-3 rounded-3xl p-5">
          <label htmlFor="nickname" className="field-label">
            별지기 이름 바꾸기
          </label>
          <div className="flex gap-2">
            <input
              id="nickname"
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              placeholder={profile?.nickname ?? '닉네임'}
              className="input-night"
            />
            <button
              type="button"
              onClick={() => updateProfile.mutate()}
              disabled={!nickname || updateProfile.isPending}
              className="btn-lantern shrink-0 px-5 text-sm"
            >
              변경
            </button>
          </div>
        </div>

        <button type="button" onClick={() => supabase.auth.signOut()} className="btn-ghost py-3 text-sm">
          오늘은 여기까지 · 로그아웃
        </button>
      </div>
    </div>
  )
}
