import type { TarotCard as Card } from '../data/cards'

type Props = {
  card: Card
  revealed: boolean
  onReveal?: () => void
  size?: 'sm' | 'md' | 'lg'
  sideways?: boolean
}

export function TarotCard({ card, revealed, onReveal, size = 'md', sideways }: Props) {
  return (
    <button
      type="button"
      className={`tarot tarot--${size} ${revealed ? 'is-revealed' : ''} ${sideways ? 'is-sideways' : ''}`}
      onClick={() => !revealed && onReveal?.()}
      aria-label={revealed ? card.name : 'Tap to reveal card'}
      disabled={revealed && !onReveal}
    >
      <span className="tarot__inner">
        <span className="tarot__face tarot__back" aria-hidden={revealed}>
          <svg viewBox="0 0 100 160" className="tarot__pattern">
            <rect x="6" y="6" width="88" height="148" rx="6" />
            <rect x="12" y="12" width="76" height="136" rx="4" />
            <circle cx="50" cy="80" r="24" />
            <circle cx="50" cy="80" r="15" />
            <path d="M50 50 L54 76 L80 80 L54 84 L50 110 L46 84 L20 80 L46 76 Z" />
            <path d="M50 22 l3 6 -3 6 -3 -6z M50 126 l3 6 -3 6 -3 -6z" />
          </svg>
          {!revealed && onReveal && <span className="tarot__hint">Tap to reveal</span>}
        </span>
        <span className="tarot__face tarot__front" aria-hidden={!revealed}>
          <span className="tarot__numeral">{card.numeral}</span>
          <span className="tarot__glyph">{card.glyph}</span>
          <span className="tarot__name">{card.name}</span>
        </span>
      </span>
    </button>
  )
}
