import { useState } from 'react'
import { Icon } from '../components/Icon'
import { PageHead } from '../components/ui'
import { ANGEL_NUMBERS, lookupAngelNumber } from '../data/angelNumbers'

export function AngelNumbers({ initial = '' }: { initial?: string }) {
  const [value, setValue] = useState(initial)
  const digits = value.replace(/\D/g, '')
  const match = lookupAngelNumber(digits)

  return (
    <div className="screen stagger">
      <PageHead
        eyebrow="Angel numbers"
        title="What are your angels saying?"
        lead="Keep seeing the same numbers on clocks, receipts or license plates? Type the sequence to read its message."
      />
      <label className="field field--number">
        <span className="sr-only">Number you keep seeing</span>
        <input
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={4}
          value={digits}
          onChange={(e) => setValue(e.target.value)}
          placeholder="1111"
          autoComplete="off"
        />
      </label>

      {match ? (
        <section className="panel number-card reveal-text" key={match.number}>
          <span className="number-card__digits">{match.number}</span>
          <h2 className="title">{match.title}</h2>
          <p className="body reading-text">{match.meaning}</p>
          <div className="meaning">
            <section className="meaning__item">
              <span className="meaning__icon"><Icon name="heart" size={18} /></span>
              <div><h3>In love</h3><p>{match.love}</p></div>
            </section>
            <section className="meaning__item">
              <span className="meaning__icon"><Icon name="card" size={18} /></span>
              <div><h3>In money</h3><p>{match.money}</p></div>
            </section>
          </div>
          <p className="advice">✦ {match.action}</p>
        </section>
      ) : (
        digits.length >= 3 && (
          <p className="body muted center-text">
            {digits} is not in our guide yet. Look for the closest repeating pattern below — its message applies too.
          </p>
        )
      )}

      <p className="section-title">The sacred sequences</p>
      <div className="numbers">
        {ANGEL_NUMBERS.map((n) => (
          <button
            key={n.number}
            className={n.number === match?.number ? 'on' : ''}
            onClick={() => {
              setValue(n.number)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <strong>{n.number}</strong>
            <small>{n.title}</small>
          </button>
        ))}
      </div>
    </div>
  )
}
