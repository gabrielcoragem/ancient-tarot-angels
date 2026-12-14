import { useMemo, useState } from 'react'
import { TarotCard } from '../components/TarotCard'
import { Icon } from '../components/Icon'
import { PageHead, toast, useCardSheet } from '../components/ui'
import { OPENING_CARDS, buildFullReading, firstName } from '../lib/reading'
import { useStored, type Profile } from '../lib/storage'
import type { Go } from '../App'

export function Reading({ profile, go }: { profile: Profile; go: Go }) {
  const reading = useMemo(() => buildFullReading(profile), [profile])
  const openCard = useCardSheet()
  const [progress, setProgress] = useStored<number>('readingProgress', 0)
  const [started, setStarted] = useState(progress > 0)
  const total = reading.positions.length
  const done = progress >= total
  const share = async () => {
    const text = `My Angel Tarot reading:\n${reading.positions.map((p) => `• ${p.position}: ${p.card.name}`).join('\n')}`
    if (navigator.share) await navigator.share({ title: 'My Angel Tarot Reading', text }).catch(() => {})
    else {
      await navigator.clipboard?.writeText(text)
      toast('Reading copied')
    }
  }

  return (
    <div className="screen stagger">
      <PageHead eyebrow="The Ancient Tarot of the Angels" title={`${firstName(profile)}’s Complete Reading`} />

      <section className="panel">
        <p className="eyebrow">Where your reading began</p>
        <div className="opening">
          {OPENING_CARDS.map(({ position, card }, i) => (
            <div key={card.id} className="opening__item">
              <TarotCard card={card} revealed size="xs" sideways={card.id === 16} deal delay={i * 120} onOpen={() => openCard(card.id)} />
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
        <div className="center begin">
          <div className="deck" aria-hidden>
            {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} style={{ ['--i' as string]: i }} />)}
          </div>
          <p className="body muted">Find a quiet place. Reveal one card at a time and read each message slowly.</p>
          <button
            className="btn btn--gold btn--shine"
            onClick={() => {
              setStarted(true)
              setTimeout(() => document.querySelector('.spread.is-pending')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
            }}
          >
            Begin my reading
          </button>
        </div>
      ) : (
        <>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(progress, total)}>
            {reading.positions.map((p, i) => (
              <span key={p.key} className={i < progress ? 'on' : i === progress ? 'next' : ''} />
            ))}
          </div>

          {reading.positions.map((pos, i) => {
            if (i > progress) return null
            const isRevealed = i < progress
            return (
              <section key={pos.key} className={`panel spread ${isRevealed ? 'is-revealed' : 'is-pending'}`}>
                <p className="eyebrow">
                  Card {i + 1} of {total} · {pos.position}
                </p>
                <h2 className="title title--question">{pos.question}</h2>
                <div className="spread__body">
                  <TarotCard
                    card={pos.card}
                    revealed={isRevealed}
                    onReveal={() => setProgress(i + 1)}
                    onOpen={() => openCard(pos.card.id)}
                    size="lg"
                    deal
                  />
                  {isRevealed && (
                    <div className="reveal-text">
                      <h3 className="title">{pos.card.name}</h3>
                      <p className="chips">{pos.card.keywords.map((k) => <span key={k}>{k}</span>)}</p>
                      <p className="body reading-text">{pos.interpretation}</p>
                      {pos.key === 'abundance' && (
                        <div className="callout callout--glow">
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
            <section className="panel prayer reveal-text">
              <div className="prayer__halo" aria-hidden />
              <p className="eyebrow">Your personal prayer</p>
              <h2 className="title">Aligning with your path</h2>
              <p className="prayer__text">{reading.prayer}</p>
              <p className="fine">Say it each morning for the next 21 days.</p>
              <div className="row">
                <button className="btn btn--gold btn--sm" onClick={() => go('surprise')}>
                  <Icon name="sparkle" size={18} /> Start the 21-day journey
                </button>
                <button className="btn btn--ghost btn--sm" onClick={share}>
                  <Icon name="share" size={18} /> Share
                </button>
              </div>
              <button
                className="link-btn"
                onClick={() => {
                  setProgress(0)
                  setStarted(false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <Icon name="refresh" size={16} /> Read again from the start
              </button>
            </section>
          )}
        </>
      )}
    </div>
  )
}
