import { useState } from 'react'
import { TarotCard } from '../components/TarotCard'
import { PageHead, useCardSheet } from '../components/ui'
import { MAJOR_ARCANA } from '../data/cards'

export function Library() {
  const openCard = useCardSheet()
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const list = MAJOR_ARCANA.filter(
    (c) => !term || c.name.toLowerCase().includes(term) || c.keywords.some((k) => k.toLowerCase().includes(term)),
  )

  return (
    <div className="screen stagger">
      <PageHead
        eyebrow="Card library"
        title="The 22 Major Arcana"
        lead="Tap any card to read its full angelic meaning — love, abundance, reversed, its angel and a yes-or-no answer."
      />
      <label className="field field--search">
        <span className="sr-only">Search cards</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or theme (e.g. love)" />
      </label>
      <div className="library">
        {list.map((c, i) => (
          <div key={c.id} className="library__item">
            <TarotCard card={c} revealed size="sm" deal delay={Math.min(i, 12) * 50} onOpen={() => openCard(c.id)} />
            <small>{c.keywords[0]}</small>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="body muted center-text">No card matches “{q}”.</p>}
    </div>
  )
}
