import { useState } from 'react'
import { TarotCard } from '../components/TarotCard'
import { dailyCard, firstName, guardianAngel } from '../lib/reading'
import { useStored, type Profile } from '../lib/storage'
import { todayKey } from '../lib/rng'
import type { Route } from '../App'

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export function Home({ profile, go }: { profile: Profile; go: (r: Route) => void }) {
  const card = dailyCard(profile)
  const [revealedDays, setRevealedDays] = useStored<string[]>('dailyRevealed', [])
  const [readingProgress] = useStored<number>('readingProgress', 0)
  const revealed = revealedDays.includes(todayKey())
  const [justRevealed, setJustRevealed] = useState(false)
  const angel = guardianAngel(profile)
  const [opened] = useStored<boolean>('surpriseOpened', false)

  const reveal = () => {
    setRevealedDays((d) => [...d, todayKey()].slice(-60))
    setJustRevealed(true)
  }

  return (
    <div className="screen">
      <header className="hero">
        <p className="eyebrow">{greeting()}</p>
        <h1 className="display display--sm">{firstName(profile)}, the cards are waiting</h1>
      </header>

      <section className="panel daily">
        <div className="daily__card">
          <TarotCard card={card} revealed={revealed} onReveal={reveal} size="md" />
        </div>
        <div className="daily__text">
          <p className="eyebrow">Your card for today</p>
          {revealed ? (
            <div className={justRevealed ? 'fade-in' : ''}>
              <h2 className="title">{card.name}</h2>
              <p className="chips">{card.keywords.map((k) => <span key={k}>{k}</span>)}</p>
              <p className="body">{card.message}</p>
              <p className="advice">✦ {card.advice}</p>
            </div>
          ) : (
            <p className="body muted">Take a deep breath, hold a question in your heart, and tap the card.</p>
          )}
        </div>
      </section>

      <button className="feature feature--main" onClick={() => go('reading')}>
        <span className="feature__icon">✦</span>
        <span>
          <strong>Your Complete Angel Tarot Reading</strong>
          <small>
            {readingProgress >= 6 ? 'Fully revealed · read again anytime' : `${readingProgress} of 6 cards revealed · continue`}
          </small>
        </span>
        <span className="feature__arrow">›</span>
      </button>

      <div className="grid">
        <button className="feature" onClick={() => go('guide')}>
          <span className="feature__icon">🕯</span>
          <strong>Ask the Guide</strong>
          <small>Guidance for any moment</small>
        </button>
        <button className="feature" onClick={() => go('sounds')}>
          <span className="feature__icon">♫</span>
          <strong>Angelic Sounds</strong>
          <small>8 sacred frequencies</small>
        </button>
        <button className="feature" onClick={() => go('prayers')}>
          <span className="feature__icon">🙏</span>
          <strong>Healing Prayers</strong>
          <small>Comfort & strength</small>
        </button>
        <button className="feature feature--surprise" onClick={() => go('surprise')}>
          <span className="feature__icon">🎁</span>
          <strong>Special Surprise</strong>
          <small>{opened ? `Your angel: ${angel.name}` : "A gift awaits you"}</small>
        </button>
      </div>
    </div>
  )
}
