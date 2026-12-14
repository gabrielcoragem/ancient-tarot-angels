import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { PageHead } from '../components/ui'
import { cssVars } from '../components/TarotCard'
import { SOUND_TRACKS, canSetVolume, playSound, setVolume, stopSound, type SoundTrack } from '../lib/audio'

const TIMERS = [5, 10, 20, 30]
/** Breathing guide: 4 s in, 2 s hold, 6 s out. */
const BREATH = [
  { label: 'Breathe in', secs: 4 },
  { label: 'Hold', secs: 2 },
  { label: 'Breathe out', secs: 6 },
]
const CYCLE = BREATH.reduce((s, b) => s + b.secs, 0)

export function Sounds() {
  const [playing, setPlaying] = useState<SoundTrack | null>(null)
  const [volume, setVol] = useState(0.5)
  const [minutes, setMinutes] = useState(10)
  const [remaining, setRemaining] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      stopSound(0.5)
      window.clearInterval(timer.current)
    },
    [],
  )

  const stop = () => {
    stopSound()
    setPlaying(null)
    setRemaining(0)
    window.clearInterval(timer.current)
  }

  const start = (t: SoundTrack) => {
    if (playing?.id === t.id) return stop()
    setBlocked(false)
    playSound(t, volume).then((ok) => {
      if (ok) {
        requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
        return
      }
      setBlocked(true)
      setPlaying(null)
      setRemaining(0)
      window.clearInterval(timer.current)
    })
    setPlaying(t)
    setRemaining(minutes * 60)
    window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          stopSound(4)
          setPlaying(null)
          window.clearInterval(timer.current)
          return 0
        }
        return r - 1
      })
    }, 1000)
  }

  const elapsed = playing ? minutes * 60 - remaining : 0
  const inCycle = elapsed % CYCLE
  const phase = inCycle < 4 ? BREATH[0] : inCycle < 6 ? BREATH[1] : BREATH[2]
  const mmss = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`

  return (
    <div className="stack stagger">
      <PageHead
        eyebrow="Sacred angelic sounds"
        title="Raise your vibration"
        lead="Use headphones, close your eyes and follow the breathing light. Choose the frequency that matches your intention."
      />

      {playing && (
        <section className="now-playing" style={cssVars({ '--tone': playing.color, '--cycle': `${CYCLE}s` })}>
          <div className="breath" aria-hidden>
            <span className="breath__ring" />
            <span className="breath__ring" />
            <span className="breath__core" />
          </div>
          <p className="breath__label" aria-live="polite">{phase.label}</p>
          <div>
            <p className="eyebrow">Now playing · {mmss} left</p>
            <h2 className="title">{playing.title}</h2>
            <p className="body muted">{playing.hz} Hz · {playing.intention}</p>
          </div>
          <div className="eq" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => <i key={i} style={cssVars({ '--i': i })} />)}
          </div>
          <button className="btn btn--ghost btn--sm" onClick={stop}>
            <Icon name="pause" size={16} /> Stop
          </button>
        </section>
      )}

      <section className="panel controls">
        <div>
          <p className="eyebrow">Session length</p>
          <div className="segmented segmented--even">
            {TIMERS.map((m) => (
              <button key={m} className={m === minutes ? 'on' : ''} onClick={() => setMinutes(m)} disabled={!!playing}>
                {m} min
              </button>
            ))}
          </div>
        </div>
        {canSetVolume ? (
        <label className="field">
          <span>Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            style={cssVars({ '--fill': `${volume * 100}%` })}
            onChange={(e) => {
              const v = Number(e.target.value)
              setVol(v)
              setVolume(v)
            }}
          />
        </label>
        ) : (
          <p className="fine">Use your phone’s volume buttons to adjust the sound. It plays even in silent mode.</p>
        )}
      </section>
      {blocked && (
        <p className="error" role="alert">
          Your browser blocked the sound. Tap the frequency again — and check that your phone’s volume is up.
        </p>
      )}

      <ul className="tracks stagger">
        {SOUND_TRACKS.map((tr) => (
          <li key={tr.id}>
            <button
              className={`track ${playing?.id === tr.id ? 'is-playing' : ''}`}
              onClick={() => start(tr)}
              style={cssVars({ '--tone': tr.color })}
            >
              <span className="track__hz">
                {tr.hz}
                <small>Hz</small>
              </span>
              <span className="track__text">
                <strong>{tr.title}</strong>
                <small>{tr.intention}</small>
              </span>
              <span className="track__play">
                <Icon name={playing?.id === tr.id ? 'pause' : 'play'} size={16} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
