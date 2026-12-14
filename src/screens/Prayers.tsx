import { useState } from 'react'
import { Icon } from '../components/Icon'
import { PageHead, toast } from '../components/ui'
import { PRAYERS, type Prayer } from '../data/prayers'
import { useStored } from '../lib/storage'

const CATEGORIES = ['All', 'Favorites', ...Array.from(new Set(PRAYERS.map((p) => p.category)))]

export function Prayers() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState<Prayer | null>(null)
  const [favorites, setFavorites] = useStored<string[]>('favoritePrayers', [])

  const toggleFav = (id: string) => {
    const saved = favorites.includes(id)
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
    toast(saved ? 'Removed from favorites' : 'Saved to favorites')
  }

  const list = PRAYERS.filter((p) =>
    filter === 'All' ? true : filter === 'Favorites' ? favorites.includes(p.id) : p.category === filter,
  )

  if (open) {
    const fav = favorites.includes(open.id)
    return (
      <div className="stack">
        <button className="link-btn link-btn--back" onClick={() => setOpen(null)}>
          <Icon name="back" size={16} /> All prayers
        </button>
        <section className="panel prayer reveal-text">
          <div className="prayer__halo" aria-hidden />
          <p className="eyebrow">{open.category} · {open.when}</p>
          <h1 className="display display--sm">{open.title}</h1>
          <p className="prayer__text">{open.text}</p>
          <div className="row">
            <button className={`btn btn--sm ${fav ? 'btn--ghost' : 'btn--gold'}`} onClick={() => toggleFav(open.id)}>
              <Icon name="heart" size={18} /> {fav ? 'Saved' : 'Save to favorites'}
            </button>
            {'share' in navigator && (
              <button
                className="btn btn--ghost btn--sm"
                onClick={() => navigator.share({ title: open.title, text: open.text }).catch(() => {})}
              >
                <Icon name="share" size={18} /> Share
              </button>
            )}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="stack stagger">
      <PageHead eyebrow="The guide’s healing prayers" title="Words of comfort & strength" />
      <div className="segmented segmented--scroll">
        {CATEGORIES.map((c) => (
          <button key={c} className={c === filter ? 'on' : ''} onClick={() => setFilter(c)}>
            {c === 'Favorites' ? `♥ ${c}` : c}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="body muted center-text">Tap “Save to favorites” on any prayer to keep it here.</p>}
      <ul className="prayer-list stagger" key={filter}>
        {list.map((p) => (
          <li key={p.id}>
            <button className="feature feature--main" onClick={() => setOpen(p)}>
              <span className={`feature__icon ${favorites.includes(p.id) ? 'is-fav' : ''}`}>
                <Icon name={favorites.includes(p.id) ? 'heart' : 'pray'} />
              </span>
              <span>
                <strong>{p.title}</strong>
                <small>{p.category} · {p.when}</small>
              </span>
              <Icon name="arrow" className="feature__arrow" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
