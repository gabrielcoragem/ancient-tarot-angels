import { Icon } from '../components/Icon'
import { PageHead, Ring, toast } from '../components/ui'
import { LESSONS } from '../data/lessons'
import { useStored } from '../lib/storage'
import type { Go } from '../App'

export function Academy({ go }: { go: Go }) {
  const [done] = useStored<string[]>('lessonsDone', [])
  const count = LESSONS.filter((l) => done.includes(l.id)).length
  const next = LESSONS.find((l) => !done.includes(l.id))

  return (
    <div className="screen stagger">
      <PageHead
        eyebrow="Angel Academy"
        title="Learn to read with the angels"
        lead="Eight short lessons to understand your cards, recognize angelic signs and turn guidance into action."
      />
      <section className="panel academy-head">
        <Ring value={count} total={LESSONS.length} size={64}>
          {count}/{LESSONS.length}
        </Ring>
        <div>
          <strong>{count === LESSONS.length ? 'Academy complete ✦' : `${LESSONS.length - count} lessons to go`}</strong>
          {next && (
            <button className="link-btn" onClick={() => go('lesson', next.id)}>
              {count ? 'Continue' : 'Start'}: {next.title} <Icon name="arrow" size={16} />
            </button>
          )}
        </div>
      </section>
      <ol className="lessons">
        {LESSONS.map((l, i) => {
          const ok = done.includes(l.id)
          return (
            <li key={l.id}>
              <button className={`lesson-row ${ok ? 'is-done' : ''}`} onClick={() => go('lesson', l.id)}>
                <span className="lesson-row__num">{ok ? <Icon name="check" size={18} /> : i + 1}</span>
                <span className="lesson-row__text">
                  <strong>{l.title}</strong>
                  <small>{l.minutes} min · {l.summary}</small>
                </span>
                <Icon name="arrow" className="feature__arrow" />
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function Lesson({ id, go }: { id: string; go: Go }) {
  const [done, setDone] = useStored<string[]>('lessonsDone', [])
  const index = Math.max(0, LESSONS.findIndex((l) => l.id === id))
  const lesson = LESSONS[index]
  const next = LESSONS[index + 1]
  const ok = done.includes(lesson.id)

  const complete = () => {
    if (!ok) {
      setDone((d) => [...d, lesson.id])
      toast('Lesson complete')
    }
    go(next ? 'lesson' : 'academy', next?.id)
  }

  return (
    <article className="screen stagger">
      <header className="hero">
        <p className="eyebrow">Lesson {index + 1} of {LESSONS.length} · {lesson.minutes} min read</p>
        <h1 className="display display--sm">{lesson.title}</h1>
        <p className="lead">{lesson.summary}</p>
      </header>
      <div className="lesson-body">
        {lesson.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <section className="callout callout--block">
        <span>Practice for today</span>
        <p>{lesson.practice}</p>
      </section>
      <button className="btn btn--gold btn--shine" onClick={complete}>
        <Icon name="check" size={18} /> {ok ? (next ? 'Next lesson' : 'Back to the Academy') : next ? 'Complete & continue' : 'Complete the Academy'}
      </button>
    </article>
  )
}
