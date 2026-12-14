import { firstName, guardianAngel } from '../lib/reading'
import { useStored, type Profile } from '../lib/storage'

const JOURNEY = [
  'Say your personal prayer from your reading out loud.',
  'Write three things you are grateful for.',
  'Listen to "Release of Fear" (396 Hz) for 10 minutes.',
  'List every source of income or support you have, however small.',
  'Do one kind thing for yourself — without guilt.',
  'Draw a card in Ask the Guide about your biggest worry.',
  'Clear one drawer, corner or folder. Make space to receive.',
  'Write down one money decision you have been avoiding.',
  'Listen to "Heart of Love" (528 Hz) before sleeping.',
  'Send a kind message to someone you miss.',
  'Say "no" to one thing that drains you.',
  'Re-read the "What You Must Release" card of your reading.',
  'Spend 15 minutes learning something that could increase your income.',
  'Pray the "Prayer for Open Doors" in the morning.',
  'Walk outside for 10 minutes and notice beauty.',
  'Write a letter of forgiveness — you don’t need to send it.',
  'Take one concrete step toward the plan in your Abundance card.',
  'Listen to "Clear Mind" (741 Hz) before an important decision.',
  'Tell someone you trust about a dream you have.',
  'Look back at your guidance journal. What has changed?',
  'Celebrate. Write how you feel compared to day one.',
]

export function Surprise({ profile }: { profile: Profile }) {
  const angel = guardianAngel(profile)
  const [opened, setOpened] = useStored<boolean>('surpriseOpened', false)
  const [done, setDone] = useStored<number[]>('journeyDone', [])
  const toggle = (i: number) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
  const pct = Math.round((done.length / JOURNEY.length) * 100)

  if (!opened) {
    return (
      <div className="screen center surprise-gate">
        <div className="gift" aria-hidden>🎁</div>
        <p className="eyebrow">Your special surprise</p>
        <h1 className="display display--sm">A gift prepared only for you, {firstName(profile)}</h1>
        <p className="lead">Based on the month you were born, one angel has watched over you from the very beginning.</p>
        <button className="btn btn--gold" onClick={() => setOpened(true)}>
          Unwrap my gift
        </button>
      </div>
    )
  }

  return (
    <div className="screen">
      <section className="panel angel fade-in" style={{ ['--tone' as string]: angel.color }}>
        <div className="angel__halo" aria-hidden />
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
                <span className="journey__day">Day {i + 1}</span>
                <span>{task}</span>
              </label>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
