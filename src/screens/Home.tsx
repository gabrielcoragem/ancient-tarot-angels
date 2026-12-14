import { useState } from 'react'
import { TarotCard } from '../components/TarotCard'
import { Icon, type IconName } from '../components/Icon'
import { Ring, toast, useCardSheet } from '../components/ui'
import { extraFor } from '../data/cardExtras'
import { dailyCard, firstName, guardianAngel } from '../lib/reading'
import { JOURNEY, READING_TOTAL, useCounts } from '../lib/progress'
import { useStored, type Profile } from '../lib/storage'
import { todayKey } from '../lib/rng'
import type { Go } from '../App'

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export function Home({ profile, go }: { profile: Profile; go: Go }) {
  const card = dailyCard(profile)
  const extra = extraFor(card.id)
  const openCard = useCardSheet()
  const [revealedDays, setRevealedDays] = useStored<string[]>('dailyRevealed', [])
  const [journeyDone, setJourneyDone] = useStored<number[]>('journeyDone', [])
  const [opened] = useStored<boolean>('surpriseOpened', false)
  const counts = useCounts()
  const revealed = revealedDays.includes(todayKey())
  const [justRevealed, setJustRevealed] = useState(false)
  const angel = guardianAngel(profile)
  const nextDay = JOURNEY.findIndex((_, i) => !journeyDone.includes(i))
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  const reveal = () => {
    setRevealedDays((d) => (d.includes(todayKey()) ? d : [...d, todayKey()].slice(-400)))
    setJustRevealed(true)
  }

  const completeStep = () => {
    if (nextDay < 0) return
    setJourneyDone((d) => [...d, nextDay])
    toast(nextDay === JOURNEY.length - 1 ? 'Journey complete — beautiful work!' : `Day ${nextDay + 1} complete`)
  }

  return (
    <div className="screen stagger">
      <header className="hero">
        <p className="eyebrow">{greeting()} · {today}</p>
        <h1 className="display display--sm">{firstName(profile)}, the cards are waiting</h1>
      </header>

      <section className={`panel daily ${revealed ? 'is-open' : ''}`}>
        <div className="daily__card">
          <TarotCard card={card} revealed={revealed} onReveal={reveal} onOpen={() => openCard(card.id)} size="md" />
        </div>
        <div className="daily__text">
          <p className="eyebrow">Your card for today</p>
          {revealed ? (
            <div className={justRevealed ? 'reveal-text' : ''}>
              <h2 className="title">{card.name}</h2>
              <p className="chips">{card.keywords.map((k) => <span key={k}>{k}</span>)}</p>
              <p className="body">{card.message}</p>
            </div>
          ) : (
            <p className="body muted">Take a deep breath, hold a question in your heart, and tap the card.</p>
          )}
        </div>
        {revealed && (
          <div className={`daily__more ${justRevealed ? 'reveal-text' : ''}`}>
            {extra && <blockquote className="affirmation affirmation--sm">“{extra.affirmation}”</blockquote>}
            <button className="link-btn" onClick={() => openCard(card.id)}>
              See the full meaning <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </section>

      <button className="feature feature--main" onClick={() => go('reading')}>
        <Ring value={counts.reading} total={READING_TOTAL}>
          {counts.reading}/{READING_TOTAL}
        </Ring>
        <span>
          <strong>Your Complete Angel Tarot Reading</strong>
          <small>
            {counts.reading >= READING_TOTAL
              ? 'Fully revealed · read again anytime'
              : counts.reading === 0
                ? 'Your 6 cards are ready to be revealed'
                : `${counts.reading} of ${READING_TOTAL} cards revealed · continue`}
          </small>
        </span>
        <Icon name="arrow" className="feature__arrow" />
      </button>

      <section className="panel step">
        <div className="step__head">
          <p className="eyebrow">21-Day Harvest Journey</p>
          <span className="pill">{counts.journey}/{JOURNEY.length}</span>
        </div>
        <div className="bar"><span style={{ width: `${(counts.journey / JOURNEY.length) * 100}%` }} /></div>
        {nextDay >= 0 ? (
          <>
            <h3 className="title title--sm">Day {nextDay + 1}: {JOURNEY[nextDay]}</h3>
            <div className="row">
              <button className="btn btn--gold btn--sm" onClick={completeStep}>
                <Icon name="check" size={18} /> Mark as done
              </button>
              <button className="btn btn--ghost btn--sm" onClick={() => go('surprise')}>See all days</button>
            </div>
          </>
        ) : (
          <h3 className="title title--sm">You completed all 21 days. Your harvest has begun. ✦</h3>
        )}
      </section>

      <p className="section-title">Your sanctuary</p>
      <div className="grid">
        <Tile icon="candle" title="Ask the Guide" sub="Guidance for any moment" onClick={() => go('guide')} />
        <Tile icon="sound" title="Angelic Sounds" sub="8 sacred frequencies" onClick={() => go('heal', 'sounds')} />
        <Tile icon="pray" title="Healing Prayers" sub="24 prayers of comfort" onClick={() => go('heal', 'prayers')} />
        <Tile icon="hash" title="Angel Numbers" sub="Decode 111, 444, 1111…" onClick={() => go('numbers')} />
        <Tile icon="book" title="Angel Academy" sub={`${counts.lessons}/8 lessons`} onClick={() => go('academy')} />
        <Tile icon="cards" title="Card Library" sub="All 22 Major Arcana" onClick={() => go('library')} />
      </div>
      <button className="feature feature--surprise" onClick={() => go('surprise')}>
        <span className="feature__icon feature__icon--gift"><Icon name="gift" size={24} /></span>
        <span>
          <strong>Special Surprise</strong>
          <small>{opened ? `Your guardian angel: ${angel.name}` : 'A gift prepared only for you'}</small>
        </span>
        <Icon name="arrow" className="feature__arrow" />
      </button>
    </div>
  )
}

function Tile({ icon, title, sub, onClick }: { icon: IconName; title: string; sub: string; onClick: () => void }) {
  return (
    <button className="tile" onClick={onClick}>
      <span className="tile__icon"><Icon name={icon} size={22} /></span>
      <strong>{title}</strong>
      <small>{sub}</small>
    </button>
  )
}
