import { useEffect, useRef, useState } from 'react'
import { SOUND_TRACKS, playSound, setVolume, stopSound, type SoundTrack } from '../lib/audio'

const TIMERS = [5, 10, 20, 30]

export function Sounds() {
  const [playing, setPlaying] = useState<SoundTrack | null>(null)
  const [volume, setVol] = useState(0.5)
  const [minutes, setMinutes] = useState(10)
  const [remaining, setRemaining] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => {
    stopSound(0.5)
    window.clearInterval(timer.current)
  }, [])

  const stop = () => {
    stopSound()
    setPlaying(null)
    setRemaining(0)
    window.clearInterval(timer.current)
  }

  const start = (t: SoundTrack) => {
    if (playing?.id === t.id) return stop()
    playSound(t, volume)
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

  const mmss = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`

  return (
    <div className="screen">
      <header className="hero">
        <p className="eyebrow">Sacred angelic sounds</p>
        <h1 className="display display--sm">Raise your vibration</h1>
        <p className="lead">Use headphones, close your eyes and breathe slowly. Choose the frequency that matches your intention.</p>
      </header>

      <section className="panel controls">
        <div>
          <p className="eyebrow">Session length</p>
          <div className="segmented">
            {TIMERS.map((m) => (
              <button key={m} className={m === minutes ? 'on' : ''} onClick={() => setMinutes(m)} disabled={!!playing}>
                {m} min
              </button>
            ))}
          </div>
        </div>
        <label className="field">
          <span>Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => {
              const v = Number(e.target.value)
              setVol(v)
              setVolume(v)
            }}
          />
        </label>
      </section>

      {playing && (
        <section className="now-playing" style={{ ['--tone' as string]: playing.color }}>
          <div className="orb" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <div>
            <p className="eyebrow">Now playing · {mmss}</p>
            <h2 className="title">{playing.title}</h2>
            <p className="body muted">{playing.hz} Hz · {playing.intention}</p>
          </div>
          <button className="btn btn--ghost" onClick={stop}>Stop</button>
        </section>
      )}

      <ul className="tracks">
        {SOUND_TRACKS.map((t) => (
          <li key={t.id}>
            <button className={`track ${playing?.id === t.id ? 'is-playing' : ''}`} onClick={() => start(t)} style={{ ['--tone' as string]: t.color }}>
              <span className="track__hz">{t.hz}<small>Hz</small></span>
              <span className="track__text">
                <strong>{t.title}</strong>
                <small>{t.intention}</small>
              </span>
              <span className="track__play">{playing?.id === t.id ? '❚❚' : '▶'}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
