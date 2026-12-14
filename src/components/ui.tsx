import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { cardById } from '../data/cards'
import { extraFor } from '../data/cardExtras'
import { TarotCard, cssVars } from './TarotCard'
import { Icon } from './Icon'

/* ---------- Bottom sheet (slide up, drag down to close) ---------- */

export function Sheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const [mounted, setMounted] = useState(open)
  const [leaving, setLeaving] = useState(false)
  const [drag, setDrag] = useState(0)
  const startY = useRef<number | null>(null)
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setMounted(true)
      setLeaving(false)
      setDrag(0)
      return
    }
    if (!mounted) return
    setLeaving(true)
    const t = window.setTimeout(() => setMounted(false), 280)
    return () => window.clearTimeout(t)
  }, [open, mounted])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('locked')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('locked')
    }
  }, [open, onClose])

  if (!mounted) return null

  return (
    <div className={`sheet-wrap ${leaving ? 'is-leaving' : ''}`} role="dialog" aria-modal aria-label={label}>
      <div className="sheet-backdrop" onClick={onClose} />
      <div
        ref={body}
        className="sheet"
        style={drag ? cssVars({ transform: `translateY(${drag}px)`, transition: 'none' }) : undefined}
        onTouchStart={(e) => {
          startY.current = (body.current?.scrollTop ?? 0) <= 0 ? e.touches[0].clientY : null
        }}
        onTouchMove={(e) => {
          if (startY.current === null) return
          const dy = e.touches[0].clientY - startY.current
          setDrag(dy > 0 ? dy : 0)
        }}
        onTouchEnd={() => {
          if (drag > 110) onClose()
          setDrag(0)
          startY.current = null
        }}
      >
        <div className="sheet__handle" aria-hidden />
        <button className="sheet__close" onClick={onClose} aria-label="Close">
          <Icon name="close" size={20} />
        </button>
        {children}
      </div>
    </div>
  )
}

/* ---------- Card meaning sheet, available everywhere ---------- */

const CardSheetCtx = createContext<(id: number) => void>(() => {})
export const useCardSheet = () => useContext(CardSheetCtx)

export function CardSheetProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<number | null>(null)
  // Keep showing the last card while the sheet slides away.
  const [shown, setShown] = useState(0)
  const open = useCallback((n: number) => {
    setShown(n)
    setId(n)
  }, [])
  const card = cardById(shown)
  const extra = extraFor(card.id)

  return (
    <CardSheetCtx.Provider value={open}>
      {children}
      <Sheet open={id !== null} onClose={() => setId(null)} label={card.name}>
        <div className="card-detail" key={card.id}>
          <div className="card-detail__top">
            <TarotCard card={card} revealed size="lg" deal />
          </div>
          <p className="eyebrow center-text">Major Arcana · {card.numeral}</p>
          <h2 className="display display--sm center-text">{card.name}</h2>
          <p className="chips chips--center">{card.keywords.map((k) => <span key={k}>{k}</span>)}</p>
          {extra && <blockquote className="affirmation">“{extra.affirmation}”</blockquote>}
          <div className="meaning stagger">
            <Meaning icon="sparkle" title="The message">{card.message}</Meaning>
            <Meaning icon="heart" title="Love & family">{card.love}</Meaning>
            <Meaning icon="card" title="Abundance">{card.abundance}</Meaning>
            {extra && <Meaning icon="moon" title="When reversed">{extra.reversed}</Meaning>}
            <Meaning icon="candle" title="The angels’ advice">{card.advice}</Meaning>
          </div>
          {extra && (
            <div className="duo">
              <div className="callout">
                <span>Angel of this card</span>
                <strong>{extra.angel}</strong>
              </div>
              <div className="callout">
                <span>Yes or no?</span>
                <strong>{extra.yesNo}</strong>
              </div>
            </div>
          )}
          {extra && (
            <div className="reflect">
              <span className="eyebrow">Reflect & journal</span>
              <p>{extra.reflection}</p>
            </div>
          )}
        </div>
      </Sheet>
    </CardSheetCtx.Provider>
  )
}

function Meaning({ icon, title, children }: { icon: Parameters<typeof Icon>[0]['name']; title: string; children: ReactNode }) {
  return (
    <section className="meaning__item">
      <span className="meaning__icon"><Icon name={icon} size={18} /></span>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </section>
  )
}

/* ---------- Toast ---------- */

export const toast = (message: string) => window.dispatchEvent(new CustomEvent('atota-toast', { detail: message }))

export function Toaster() {
  const [msg, setMsg] = useState<{ text: string; key: number } | null>(null)
  useEffect(() => {
    let t: number | undefined
    const on = (e: Event) => {
      setMsg({ text: (e as CustomEvent<string>).detail, key: Date.now() })
      window.clearTimeout(t)
      t = window.setTimeout(() => setMsg(null), 2400)
    }
    window.addEventListener('atota-toast', on)
    return () => {
      window.removeEventListener('atota-toast', on)
      window.clearTimeout(t)
    }
  }, [])
  if (!msg) return null
  return (
    <div className="toast" key={msg.key} role="status">
      <Icon name="sparkle" size={16} /> {msg.text}
    </div>
  )
}

/* ---------- Progress ring ---------- */

export function Ring({ value, total, size = 56, children }: { value: number; total: number; size?: number; children?: ReactNode }) {
  const r = 24
  const c = 2 * Math.PI * r
  const pct = total ? Math.min(value / total, 1) : 0
  return (
    <span className="ring" style={cssVars({ width: size, height: size })}>
      <svg viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} className="ring__track" />
        <circle
          cx="28"
          cy="28"
          r={r}
          className="ring__value"
          strokeDasharray={c}
          style={cssVars({ '--c': c, strokeDashoffset: c * (1 - pct) })}
        />
      </svg>
      <span className="ring__label">{children}</span>
    </span>
  )
}

/* ---------- Page header ---------- */

export function PageHead({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <header className="hero">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="display display--sm">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}
