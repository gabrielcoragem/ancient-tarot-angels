import { useState, type CSSProperties } from 'react'
import type { TarotCard as Card } from '../data/cards'

type Props = {
  card: Card
  revealed: boolean
  /** Called when a face-down card is tapped. */
  onReveal?: () => void
  /** Called when a face-up card is tapped (e.g. to open its meaning). */
  onOpen?: () => void
  size?: 'xs' | 'sm' | 'md' | 'lg'
  sideways?: boolean
  /** Play the "dealt onto the table" entrance, after `delay` ms. */
  deal?: boolean
  delay?: number
}

/** Force text (not emoji) presentation for symbols like ♌ ⚖ ☀. */
export const textGlyph = (g: string) => `${g}\uFE0E`

export const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties

const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5)
const SPARKS = 14

export function TarotCard({ card, revealed, onReveal, onOpen, size = 'md', sideways, deal, delay = 0 }: Props) {
  const [burst, setBurst] = useState(0)
  const canReveal = !revealed && !!onReveal
  const canOpen = revealed && !!onOpen
  const interactive = canReveal || canOpen

  const click = () => {
    if (canReveal) {
      navigator.vibrate?.(18)
      setBurst((b) => b + 1)
      onReveal?.()
    } else if (canOpen) onOpen?.()
  }

  const cls = [
    'tarot',
    `tarot--${size}`,
    revealed && 'is-revealed',
    sideways && 'is-sideways',
    deal && 'is-dealt',
    canReveal && 'is-waiting',
    canOpen && 'is-openable',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={cls}
      style={cssVars({ '--delay': `${delay}ms` })}
      onClick={click}
      disabled={!interactive}
      aria-label={revealed ? (canOpen ? `${card.name} — see meaning` : card.name) : 'Tap to reveal card'}
    >
      <span className="tarot__inner">
        <span className="tarot__face tarot__back" aria-hidden={revealed}>
          <svg viewBox="0 0 100 160" className="tarot__pattern">
            <rect x="6" y="6" width="88" height="148" rx="6" />
            <rect x="11" y="11" width="78" height="138" rx="4" />
            <circle cx="50" cy="80" r="26" />
            <circle cx="50" cy="80" r="17" />
            <path d="M50 48 L54.5 75.5 L82 80 L54.5 84.5 L50 112 L45.5 84.5 L18 80 L45.5 75.5 Z" />
            <path d="M50 20 l3 6 -3 6 -3 -6z M50 128 l3 6 -3 6 -3 -6z" />
            <path d="M20 22 q6 0 6 6 M80 22 q-6 0 -6 6 M20 138 q6 0 6 -6 M80 138 q-6 0 -6 -6" />
          </svg>
          {canReveal && size !== 'xs' && <span className="tarot__hint">Tap to reveal</span>}
        </span>
        <span className="tarot__face tarot__front" aria-hidden={!revealed}>
          <span className="tarot__numeral">{card.numeral}</span>
          <span className="tarot__art">
            <svg viewBox="0 0 100 100" className="tarot__rays" aria-hidden>
              <circle cx="50" cy="50" r="30" />
              {RAYS.map((a) => (
                <line key={a} x1="50" y1="12" x2="50" y2={a % 45 === 0 ? 4 : 8} transform={`rotate(${a} 50 50)`} />
              ))}
            </svg>
            <span className="tarot__glyph">{textGlyph(card.glyph)}</span>
          </span>
          <span className="tarot__name">{card.name}</span>
          <span className="tarot__shine" />
        </span>
      </span>
      {burst > 0 && (
        <span className="burst" key={burst} aria-hidden>
          {Array.from({ length: SPARKS }, (_, i) => (
            <i key={i} style={cssVars({ '--a': `${(i * 360) / SPARKS}deg`, '--d': `${70 + (i % 3) * 26}px` })} />
          ))}
        </span>
      )}
    </button>
  )
}
