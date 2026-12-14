import { useState, type FormEvent } from 'react'
import { TarotCard } from '../components/TarotCard'
import { MAJOR_ARCANA, cardById } from '../data/cards'
import { GUIDE_AREAS, firstName, guideAnswer } from '../lib/reading'
import { useStored, type GuideEntry, type Profile } from '../lib/storage'
import { GUIDE_CONTACT_URL, GUIDE_NAME } from '../config'

export function Guide({ profile }: { profile: Profile }) {
  const [history, setHistory] = useStored<GuideEntry[]>('guideHistory', [])
  const [question, setQuestion] = useState('')
  const [area, setArea] = useState<string>(GUIDE_AREAS[0])
  const [current, setCurrent] = useState<GuideEntry | null>(null)
  const [revealed, setRevealed] = useState(false)
  const name = firstName(profile)

  const ask = (e: FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return
    const card = MAJOR_ARCANA[Math.floor(Math.random() * MAJOR_ARCANA.length)]
    const entry: GuideEntry = {
      id: crypto.randomUUID(),
      question: question.trim(),
      area,
      cardId: card.id,
      askedAt: new Date().toISOString(),
    }
    setCurrent(entry)
    setRevealed(false)
    setHistory((h) => [entry, ...h].slice(0, 50))
    setQuestion('')
  }

  const answerFor = (entry: GuideEntry) => guideAnswer(cardById(entry.cardId), entry.area, name)

  return (
    <div className="screen">
      <header className="hero">
        <p className="eyebrow">Ongoing guidance</p>
        <h1 className="display display--sm">Ask the Guide</h1>
        <p className="lead">
          Whenever you need clarity — day or night — hold your question in your heart and draw a card.
        </p>
      </header>

      {!current ? (
        <form className="panel" onSubmit={ask}>
          <p className="eyebrow">What is your question about?</p>
          <div className="segmented">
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
              placeholder="e.g. Should I accept the new opportunity at work?"
            />
          </label>
          <button className="btn btn--gold" type="submit" disabled={!question.trim()}>
            Draw my card
          </button>
        </form>
      ) : (
        <section className="panel spread">
          <p className="eyebrow">“{current.question}”</p>
          <div className="spread__body">
            <TarotCard card={cardById(current.cardId)} revealed={revealed} onReveal={() => setRevealed(true)} size="lg" />
            {revealed && (
              <div className="fade-in">
                <h3 className="title">{cardById(current.cardId).name}</h3>
                <p className="body">{answerFor(current).opening}</p>
                <p className="body reading-text">{answerFor(current).focus}</p>
                <p className="advice">✦ {answerFor(current).advice}</p>
              </div>
            )}
          </div>
          {revealed && (
            <button className="btn btn--ghost" onClick={() => setCurrent(null)}>
              Ask another question
            </button>
          )}
        </section>
      )}

      {GUIDE_CONTACT_URL && (
        <a className="feature feature--main" href={GUIDE_CONTACT_URL} target="_blank" rel="noreferrer">
          <span className="feature__icon">✉</span>
          <span>
            <strong>Message {GUIDE_NAME} directly</strong>
            <small>Send your question to your personal guide</small>
          </span>
          <span className="feature__arrow">›</span>
        </a>
      )}

      {history.length > 0 && (
        <section className="panel">
          <p className="eyebrow">Your guidance journal</p>
          <ul className="history">
            {history.map((h) => (
              <li key={h.id}>
                <span className="history__glyph">{cardById(h.cardId).glyph}</span>
                <span>
                  <strong>{h.question}</strong>
                  <small>
                    {cardById(h.cardId).name} · {h.area} · {new Date(h.askedAt).toLocaleDateString('en-US')}
                  </small>
                  <em>{answerFor(h).advice}</em>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
