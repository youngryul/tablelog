import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { StarrySky } from '../components/ui/StarrySky'
import { LanternIcon } from '../components/ui/Icons'

type Mode = 'signIn' | 'signUp'

export function LoginPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('signIn')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const { error: authError } =
      mode === 'signIn'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })

    setIsSubmitting(false)

    if (authError) {
      setError(authError.message)
      return
    }

    navigate('/')
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-8 px-6 pb-[16vh]">
      <StarrySky />

      <div className="animate-float-up flex flex-col items-center text-center">
        <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(255,217,138,0.35),transparent_70%)]">
          <LanternIcon className="star-glow h-12 w-12 text-[var(--color-accent)]" />
        </div>
        <p className="mb-2 text-xs tracking-[0.3em] text-[var(--color-text-muted)]">TABLELOG</p>
        <h1 className="font-hand text-[2.1rem] leading-[1.15] font-bold text-[var(--color-text)]">
          맛집을 저장하지 말고,
          <br />
          <span className="text-[var(--color-accent)]">그날을</span> 저장하세요.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
          한 끼의 기억이 하나의 별이 되어
          <br />
          나만의 밤하늘을 채워가요.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass animate-float-up flex w-full max-w-sm flex-col gap-3 rounded-[1.75rem] p-5 shadow-[0_20px_60px_rgba(8,8,30,0.45)]"
        style={{ animationDelay: '120ms' }}
      >
        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
          className="input-night"
        />
        <input
          type="password"
          placeholder="비밀번호 (6자 이상)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          minLength={6}
          autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
          className="input-night"
        />

        {error && <p className="px-1 text-sm text-[var(--color-danger)]">{error}</p>}

        <button type="submit" disabled={isSubmitting} className="btn-lantern mt-1 py-3 text-sm">
          {isSubmitting ? '별을 켜는 중…' : mode === 'signIn' ? '밤하늘로 들어가기' : '나의 밤하늘 만들기'}
        </button>

        <button
          type="button"
          onClick={() => setMode(mode === 'signIn' ? 'signUp' : 'signIn')}
          className="py-1 text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
        >
          {mode === 'signIn' ? '처음 오셨나요? 회원가입' : '이미 계정이 있나요? 로그인'}
        </button>
      </form>
    </div>
  )
}
