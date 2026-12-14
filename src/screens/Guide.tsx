import { useState, type FormEvent } from 'react'
import { TarotCard, textGlyph } from '../components/TarotCard'
import { Icon } from '../components/Icon'
import { PageHead, useCardSheet } from '../components/ui'
import { MAJOR_ARCANA, cardById, type TarotCard as Card } from '../data/cards'
import { extraFor } from '../data/cardExtras'
import { GUIDE_AREAS, firstName } from '../lib/reading'
import { useStored, type GuideEntry, type Profile } from '../lib/storage'
import { GUIDE_CONTACT_URL, GUIDE_NAME } from '../config'

type Spread = { id: string; name: string; desc: string; positions: string[] }

const SPREADS: Spread[] = [
  { id: 'one', name: 'One Card', desc: 'A clear message for right now', positions: ['The message'] },
  { id: 'yesno', name: 'Yes or No', desc: 'A direct answer from the angels', positions: ['The answer'] },
  { id: 'three', name: 'Past · Present · Future', desc: 'How your situation is unfolding', positions: ['Past', 'Present', 'Future'] },
  {
    id: 'cross',
    name: 'Angel Cross',
    desc: 'A deeper 5-card look',
    positions: ['The situation', 'The challenge', 'The advice', 'Your angel’s help', 'Where it leads'],
  },
]

const spreadOf = (id?: string) => SPREADS.find((s) => s.id === id) ?? SPREADS[0]
const idsOf = (e: GuideEntry) => e.cardIds ?? [e.cardId]

const focusFor = (card: Card, area: string) =>
  area === 'Love' || area === 'Family' ? card.love : area === 'Money' ? card.abundance : card.message

function positionText(position: string, card: Card, area: string) {
  const extra = extraFor(card.id)
  switch (position) {
    case 'The answer':
      return extra ? `${extra.yesNo}. ${extra.yesNoText}` : card.message
    case 'Past':
      return `What shaped this: ${card.message}`
    case 'The challenge':
      return extra ? extra.reversed : card.message
    case 'The advice':
      return card.advice
    case 'Your angel’s help':
      return extra ? `${extra.angel} stands beside you in this. Hold on to these words: “${extra.affirmation}”` : card.advice
    default:
      return focusFor(card, area)
  }
}

function draw(n: number): number[] {
  const ids = MAJOR_ARCANA.map((c) => c.id)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids.slice(0, n)
}

export function Guide({ profile }: { profile: Profile }) {
  const [history, setHistory] = useStored<GuideEntry[]>('guideHistory', [])
  const [question, setQuestion] = useState('')
  const [area, setArea] = useState<string>(GUIDE_AREAS[0])
  const [spreadId, setSpreadId] = useState('one')
  const [current, setCurrent] = useState<GuideEntry | null>(null)
  const [revealed, setRevealed] = useState<number[]>([])
  const [openEntry, setOpenEntry] = useState<string | null>(null)
  const openCard = useCardSheet()
  const name = firstName(profile)

  const ask = (e: FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return
    const spread = spreadOf(spreadId)
    const cardIds = draw(spread.positions.length)
    const entry: GuideEntry = {
      id: crypto.randomUUID(),
      question: question.trim(),
      area,
      spread: spread.id,
      cardId: cardIds[0],
      cardIds,
      askedAt: new Date().toISOString(),
    }
    setCurrent(entry)
    setRevealed([])
    setHistory((h) => [entry, ...h].slice(0, 60))
    setQuestion('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (current) {
    const spread = spreadOf(current.spread)
    const ids = idsOf(current)
    const allOpen = revealed.length >= ids.length
    return (
      <div className="screen stagger">
        <PageHead eyebrow={`${spread.name} · ${current.area}`} title={`“${current.question}”`} />
        <p className="body muted center-text">
          {allOpen ? `${name}, here is what the angels placed on the table.` : 'Breathe slowly. Tap each card when you feel ready.'}
        </p>
        <div className={`table table--${ids.length}`}>
          {ids.map((id, i) => (
            <div key={i} className="table__slot">
              <TarotCard
                card={cardById(id)}
                revealed={revealed.includes(i)}
                onReveal={() => setRevealed((r) => [...r, i])}
                onOpen={() => openCard(id)}
                size={ids.length === 1 ? 'lg' : ids.length === 3 ? 'sm' : 'xs'}
                deal
                delay={i * 160}
              />
              {ids.length > 1 && <span className="table__label">{spread.positions[i]}</span>}
            </div>
          ))}
        </div>
        {ids.map((id, i) =>
          revealed.includes(i) ? (
            <section key={i} className="panel reveal-text">
              <p className="eyebrow">{spread.positions[i]}</p>
              <h3 className="title">{cardById(id).name}</h3>
              <p className="body reading-text">{positionText(spread.positions[i], cardById(id), current.area)}</p>
            </section>
          ) : null,
        )}
        {allOpen && (
          <div className="reveal-text stack">
            <p className="advice">✦ {cardById(ids[ids.length - 1]).advice}</p>
            <button className="btn btn--gold" onClick={() => setCurrent(null)}>
              Ask another question
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="screen stagger">
      <PageHead
        eyebrow="Ongoing guidance"
        title="Ask the Guide"
        lead="Whenever you need clarity — day or night — hold your question in your heart and draw your cards."
      />

      <form className="panel" onSubmit={ask}>
        <p className="eyebrow">Choose your spread</p>
        <div className="spreads">
          {SPREADS.map((s) => (
            <button type="button" key={s.id} className={`spread-opt ${s.id === spreadId ? 'on' : ''}`} onClick={() => setSpreadId(s.id)} aria-pressed={s.id === spreadId} aria-label={`${s.name}: ${s.desc}`}>
              <span className="spread-opt__cards" aria-hidden>
                {s.positions.map((_, i) => <i key={i} />)}
              </span>
              <strong>{s.name}</strong>
              <small>{s.desc}</small>
            </button>
          ))}
        </div>
        <p className="eyebrow">What is your question about?</p>
        <div className="segmented segmented--scroll">
          {GUIDE_AREAS.map((a) => (
            <button type="button" key={a} className={a === area ? 'on' : ''} onClick={() => setArea(a)}>
              {a}
            </button>
          ))}
        </div>
        <label className="field">
          <span>Your question</span>
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={spreadId === 'yesno' ? 'e.g. Is this the right time to move?' : 'e.g. What should I know about the new opportunity at work?'}
          />
        </label>
        <button className="btn btn--gold btn--shine" type="submit" disabled={!question.trim()}>
          <Icon name="sparkle" size={18} /> Draw my {spreadOf(spreadId).positions.length > 1 ? 'cards' : 'card'}
        </button>
      </form>

      {GUIDE_CONTACT_URL && (
        <a className="feature feature--main" href={GUIDE_CONTACT_URL} target="_blank" rel="noreferrer">
          <span className="feature__icon"><Icon name="mail" /></span>
          <span>
            <strong>Message {GUIDE_NAME} directly</strong>
            <small>Send your question to your personal guide</small>
          </span>
          <Icon name="arrow" className="feature__arrow" />
        </a>
      )}

      {history.length > 0 && (
        <section className="panel">
          <div className="step__head">
            <p className="eyebrow">Your guidance journal</p>
            <span className="pill">{history.length}</span>
          </div>
          <ul className="history">
            {history.map((h) => {
              const ids = idsOf(h)
              const spread = spreadOf(h.spread)
              const isOpen = openEntry === h.id
              return (
                <li key={h.id} className={isOpen ? 'open' : ''}>
                  <button className="history__row" onClick={() => setOpenEntry(isOpen ? null : h.id)} aria-expanded={isOpen}>
                    <span className="history__glyph">{textGlyph(cardById(ids[0]).glyph)}</span>
                    <span>
                      <strong>{h.question}</strong>
                      <small>
                        {ids.map((id) => cardById(id).name).join(' · ')} — {new Date(h.askedAt).toLocaleDateString('en-US')}
                      </small>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="history__body reveal-text">
                      {ids.map((id, i) => (
                        <p key={i}>
                          <strong>{spread.positions[i] ?? 'The message'} — {cardById(id).name}:</strong>{' '}
                          {positionText(spread.positions[i] ?? 'The message', cardById(id), h.area)}
                        </p>
                      ))}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
