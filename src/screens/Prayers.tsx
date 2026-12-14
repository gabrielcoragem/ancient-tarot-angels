import { useState } from 'react'
import { PRAYERS, type Prayer } from '../data/prayers'
import { useStored } from '../lib/storage'

const CATEGORIES = ['All', 'Favorites', ...Array.from(new Set(PRAYERS.map((p) => p.category)))]

export function Prayers() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState<Prayer | null>(null)
  const [favorites, setFavorites] = useStored<string[]>('favoritePrayers', [])

  const toggleFav = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const list = PRAYERS.filter((p) =>
    filter === 'All' ? true : filter === 'Favorites' ? favorites.includes(p.id) : p.category === filter,
  )

  if (open) {
    return (
      <div className="screen">
        <button className="back" onClick={() => setOpen(null)}>‹ All prayers</button>
        <section className="panel prayer fade-in">
          <p className="eyebrow">{open.category} · {open.when}</p>
          <h1 className="display display--sm">{open.title}</h1>
          <p className="prayer__text">{open.text}</p>
          <div className="row">
            <button className="btn btn--gold" onClick={() => toggleFav(open.id)}>
              {favorites.includes(open.id) ? '♥ Saved to favorites' : '♡ Save to favorites'}
            </button>
            {'share' in navigator && (
              <button className="btn btn--ghost" onClick={() => navigator.share({ title: open.title, text: open.text })}>
                Share
              </button>
            )}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="screen">
      <header className="hero">
        <p className="eyebrow">The guide’s healing prayers</p>
        <h1 className="display display--sm">Words of comfort & strength</h1>
      </header>
      <div className="segmented segmented--scroll">
        {CATEGORIES.map((c) => (
          <button key={c} className={c === filter ? 'on' : ''} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="body muted center">Tap ♡ on any prayer to keep it here.</p>}
      <ul className="prayer-list">
        {list.map((p) => (
          <li key={p.id}>
            <button className="feature feature--main" onClick={() => setOpen(p)}>
              <span className="feature__icon">{favorites.includes(p.id) ? '♥' : '✝'}</span>
              <span>
                <strong>{p.title}</strong>
                <small>{p.when}</small>
              </span>
              <span className="feature__arrow">›</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
