import { useMemo, useState } from 'react'
import { TarotCard } from '../components/TarotCard'
import { OPENING_CARDS, buildFullReading, firstName } from '../lib/reading'
import { useStored, type Profile } from '../lib/storage'

export function Reading({ profile }: { profile: Profile }) {
  const reading = useMemo(() => buildFullReading(profile), [profile])
  const [progress, setProgress] = useStored<number>('readingProgress', 0)
  const [started, setStarted] = useState(progress > 0)
  const total = reading.positions.length
  const done = progress >= total

  return (
    <div className="screen">
      <header className="hero">
        <p className="eyebrow">The Ancient Tarot of the Angels</p>
        <h1 className="display display--sm">{firstName(profile)}’s Complete Reading</h1>
      </header>

      <section className="panel">
        <p className="eyebrow">Where your reading began</p>
        <div className="opening">
          {OPENING_CARDS.map(({ position, card }) => (
            <div key={card.id} className="opening__item">
              <TarotCard card={card} revealed size="sm" sideways={card.id === 16} />
              <span className="opening__label">{position}</span>
            </div>
          ))}
        </div>
        <p className="body">
          The Wheel of Fortune showed a past full of struggle you did not deserve. The Magician confirmed the power
          already inside you. The Tower fell sideways — two futures. And the Hermit called for a guide. Now the Angel
          deck reveals the rest.
        </p>
      </section>

      {!started ? (
        <div className="center">
          <p className="body muted">Find a quiet place. Reveal one card at a time and read each message slowly.</p>
          <button className="btn btn--gold" onClick={() => setStarted(true)}>
            Begin my reading
          </button>
        </div>
      ) : (
        <>
          <div className="progress" aria-label={`${Math.min(progress, total)} of ${total} revealed`}>
            {reading.positions.map((p, i) => (
              <span key={p.key} className={i < progress ? 'on' : ''} />
            ))}
          </div>

          {reading.positions.map((pos, i) => {
            if (i > progress) return null
            const isRevealed = i < progress
            return (
              <section key={pos.key} className={`panel spread ${isRevealed ? 'fade-in' : ''}`}>
                <p className="eyebrow">
                  Card {i + 1} · {pos.position}
                </p>
                <h2 className="title title--question">{pos.question}</h2>
                <div className="spread__body">
                  <TarotCard card={pos.card} revealed={isRevealed} onReveal={() => setProgress(i + 1)} size="lg" />
                  {isRevealed && (
                    <div>
                      <h3 className="title">{pos.card.name}</h3>
                      <p className="chips">{pos.card.keywords.map((k) => <span key={k}>{k}</span>)}</p>
                      <p className="body reading-text">{pos.interpretation}</p>
                      {pos.key === 'abundance' && (
                        <div className="callout">
                          <span>Your favored window</span>
                          <strong>{reading.window.label}</strong>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )
          })}

          {done && (
            <section className="panel prayer fade-in">
              <p className="eyebrow">Your personal prayer</p>
              <h2 className="title">Aligning with your path</h2>
              <p className="prayer__text">{reading.prayer}</p>
              <p className="fine">Say it each morning for the next 21 days. Save it as a favorite in Prayers.</p>
              <button className="btn btn--ghost" onClick={() => { setProgress(0); setStarted(false); window.scrollTo(0, 0) }}>
                Read again from the start
              </button>
            </section>
          )}
        </>
      )}
    </div>
  )
}
