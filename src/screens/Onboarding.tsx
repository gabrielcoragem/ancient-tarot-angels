import { useEffect, useState, type FormEvent } from 'react'
import { APP_NAME } from '../config'
import { cssVars } from '../components/TarotCard'
import type { Profile } from '../lib/storage'

type Step = 'welcome' | 'form' | 'shuffle'

export function Onboarding({ onDone }: { onDone: (p: Profile) => void }) {
  const [step, setStep] = useState<Step>('welcome')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [error, setError] = useState('')
  const [ready, setReady] = useState<Profile | null>(null)

  useEffect(() => {
    if (!ready) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(() => onDone(ready), reduce ? 600 : 3600)
    return () => window.clearTimeout(t)
  }, [ready, onDone])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setError('Please tell us your name.')
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Please use the email from your purchase.')
    if (!birthDate) return setError('Your birth date personalizes your cards.')
    setError('')
    setReady({ name: name.trim(), email: email.trim(), birthDate, joinedAt: new Date().toISOString() })
    setStep('shuffle')
  }

  if (step === 'shuffle') {
    return (
      <div className="onboarding onboarding--shuffle" aria-live="polite">
        <div className="shuffle" aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="shuffle__card" style={cssVars({ '--i': i, '--n': 7 })} />
          ))}
        </div>
        <p className="eyebrow">Shuffling the Angel deck</p>
        <h1 className="display display--sm">For you, {ready?.name.split(' ')[0]}</h1>
        <p className="lead shimmer-text">Your cards are aligning with your name and your birth date…</p>
      </div>
    )
  }

  if (step === 'welcome') {
    return (
      <div className="onboarding">
        <div className="hero-fan" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="hero-fan__card" style={cssVars({ '--i': i })} />
          ))}
          <div className="halo" />
        </div>
        <p className="eyebrow rise" style={cssVars({ '--d': '200ms' })}>Welcome, seeker</p>
        <h1 className="display rise" style={cssVars({ '--d': '320ms' })}>{APP_NAME}</h1>
        <p className="lead rise" style={cssVars({ '--d': '440ms' })}>
          Your complete reading, daily guidance, angelic sounds and healing prayers — all in one sacred space.
        </p>
        <button className="btn btn--gold btn--shine rise" style={cssVars({ '--d': '560ms' })} onClick={() => setStep('form')}>
          Enter the sanctuary
        </button>
      </div>
    )
  }

  return (
    <form className="onboarding onboarding--form" onSubmit={submit} noValidate>
      <div className="halo halo--sm" aria-hidden />
      <p className="eyebrow rise">Personalize your cards</p>
      <h1 className="display display--sm rise" style={cssVars({ '--d': '80ms' })}>Who is the reading for?</h1>
      <label className="field rise" style={cssVars({ '--d': '160ms' })}>
        <span>Your first name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Margaret" autoComplete="given-name" enterKeyHint="next" />
      </label>
      <label className="field rise" style={cssVars({ '--d': '220ms' })}>
        <span>Email used at purchase</span>
        <input
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          autoComplete="email"
          autoCapitalize="off"
          enterKeyHint="next"
        />
      </label>
      <label className="field rise" style={cssVars({ '--d': '280ms' })}>
        <span>Birth date</span>
        <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} max="2015-12-31" />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn--gold btn--shine rise" style={cssVars({ '--d': '340ms' })} type="submit">
        Shuffle my cards
      </button>
      <p className="fine">Your details stay on this device and are only used to personalize your reading.</p>
    </form>
  )
}
