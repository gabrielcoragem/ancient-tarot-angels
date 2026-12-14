import { useState, type FormEvent } from 'react'
import { APP_NAME } from '../config'
import type { Profile } from '../lib/storage'

export function Onboarding({ onDone }: { onDone: (p: Profile) => void }) {
  const [step, setStep] = useState<'welcome' | 'form'>('welcome')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [error, setError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setError('Please tell us your name.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please use the email from your purchase.')
    if (!birthDate) return setError('Your birth date personalizes your cards.')
    onDone({ name: name.trim(), email: email.trim(), birthDate, joinedAt: new Date().toISOString() })
  }

  if (step === 'welcome') {
    return (
      <div className="onboarding">
        <div className="halo" aria-hidden />
        <p className="eyebrow">Welcome, seeker</p>
        <h1 className="display">{APP_NAME}</h1>
        <p className="lead">
          Your complete reading, daily guidance, angelic sounds and healing prayers — all in one sacred space.
        </p>
        <button className="btn btn--gold" onClick={() => setStep('form')}>
          Enter the sanctuary
        </button>
      </div>
    )
  }

  return (
    <form className="onboarding" onSubmit={submit}>
      <div className="halo" aria-hidden />
      <p className="eyebrow">Personalize your cards</p>
      <h1 className="display display--sm">Who is the reading for?</h1>
      <label className="field">
        <span>Your first name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Margaret" autoComplete="given-name" />
      </label>
      <label className="field">
        <span>Email used at purchase</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          autoComplete="email"
        />
      </label>
      <label className="field">
        <span>Birth date</span>
        <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} max="2015-12-31" />
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn btn--gold" type="submit">
        Shuffle my cards
      </button>
      <p className="fine">Your details stay on this device and are only used to personalize your reading.</p>
    </form>
  )
}
