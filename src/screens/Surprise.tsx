import { useState } from 'react'
import { Icon } from '../components/Icon'
import { toast } from '../components/ui'
import { cssVars } from '../components/TarotCard'
import { firstName, guardianAngel } from '../lib/reading'
import { JOURNEY } from '../lib/progress'
import { useStored, type Profile } from '../lib/storage'

export function Surprise({ profile }: { profile: Profile }) {
  const angel = guardianAngel(profile)
  const [opened, setOpened] = useStored<boolean>('surpriseOpened', false)
  const [done, setDone] = useStored<number[]>('journeyDone', [])
  const [unwrapping, setUnwrapping] = useState(false)
  const pct = Math.round((done.length / JOURNEY.length) * 100)

  const toggle = (i: number) => {
    const was = done.includes(i)
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
    if (!was) toast(done.length + 1 === JOURNEY.length ? 'Journey complete — beautiful work!' : `Day ${i + 1} complete`)
  }

  const unwrap = () => {
    navigator.vibrate?.([20, 60, 30])
    setUnwrapping(true)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => setOpened(true), reduce ? 0 : 1300)
  }

  if (!opened) {
    return (
      <div className="screen center surprise-gate">
        <div className={`gift ${unwrapping ? 'is-opening' : ''}`} aria-hidden>
          <span className="gift__lid" />
          <span className="gift__box" />
          <span className="gift__ribbon" />
          <span className="gift__light" />
          {unwrapping &&
            Array.from({ length: 16 }, (_, i) => (
              <i key={i} className="gift__spark" style={cssVars({ '--a': `${i * 22.5}deg`, '--d': `${90 + (i % 4) * 25}px` })} />
            ))}
        </div>
        <p className="eyebrow">Your special surprise</p>
        <h1 className="display display--sm">A gift prepared only for you, {firstName(profile)}</h1>
        <p className="lead">Based on the month you were born, one angel has watched over you from the very beginning.</p>
        <button className="btn btn--gold btn--shine" onClick={unwrap} disabled={unwrapping}>
          <Icon name="gift" size={18} /> Unwrap my gift
        </button>
      </div>
    )
  }

  return (
    <div className="screen stagger">
      <section className="panel angel" style={cssVars({ '--tone': angel.color })}>
        <div className="angel__halo" aria-hidden />
        <div className="angel__wings" aria-hidden />
        <p className="eyebrow">Your guardian angel</p>
        <h1 className="display">{angel.name}</h1>
        <p className="title title--question">{angel.title}</p>
        <p className="body reading-text">{angel.message}</p>
        <div className="callout">
          <span>Gift to you</span>
          <strong>{angel.gift}</strong>
        </div>
        <p className="advice">✦ Ritual: {angel.ritual}</p>
      </section>

      <section className="panel">
        <p className="eyebrow">Bonus · The 21-Day Harvest Journey</p>
        <h2 className="title">One small sacred action a day</h2>
        <div className="bar"><span style={{ width: `${pct}%` }} /></div>
        <p className="fine">{done.length} of {JOURNEY.length} days completed</p>
        <ol className="journey">
          {JOURNEY.map((task, i) => (
            <li key={i}>
              <label className={done.includes(i) ? 'done' : ''}>
                <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />
                <span className="check" aria-hidden><Icon name="check" size={14} /></span>
                <span className="journey__day">Day {i + 1}</span>
                <span className="journey__task">{task}</span>
              </label>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
