/**
 * Angelic sound meditations.
 *
 * Each frequency is rendered in the browser into a seamless 10-second stereo WAV loop and played
 * through a regular <audio> element (not the Web Audio graph). That is what makes it work on phones:
 * - iPhone: Web Audio is muted by the silent switch; an <audio> element is not.
 * - It keeps playing with the screen locked and shows on the lock screen (Media Session).
 * Every partial completes a whole number of cycles in 10 s, so the loop has no click.
 */
export type SoundTrack = {
  id: string
  hz: number
  title: string
  intention: string
  color: string
}

export const SOUND_TRACKS: SoundTrack[] = [
  { id: '396', hz: 396, title: 'Release of Fear', intention: 'Let go of worry and guilt', color: '#c0504d' },
  { id: '417', hz: 417, title: 'Gentle Change', intention: 'Clear the past, welcome change', color: '#e08a3c' },
  { id: '432', hz: 432, title: 'Angelic Harmony', intention: 'Calm, balance and grounding', color: '#d8b44a' },
  { id: '528', hz: 528, title: 'Heart of Love', intention: 'Love, renewal and self-care', color: '#5fae6e' },
  { id: '639', hz: 639, title: 'Harmonious Bonds', intention: 'Relationships and connection', color: '#4fa3b8' },
  { id: '741', hz: 741, title: 'Clear Mind', intention: 'Clarity and better decisions', color: '#5576c9' },
  { id: '852', hz: 852, title: 'Inner Light', intention: 'Intuition and inner vision', color: '#7d5cc6' },
  { id: '963', hz: 963, title: 'Divine Connection', intention: 'Prayer and spiritual peace', color: '#b78fd8' },
]

const RATE = 22050
const SECONDS = 10
const TAU = Math.PI * 2

/** Render one track into stereo float samples. */
function render(hz: number): [Float32Array, Float32Array] {
  const n = RATE * SECONDS
  const L = new Float32Array(n)
  const R = new Float32Array(n)
  // [frequency, gain, pan (-1 left … 1 right), swells with the slow "breath"?]
  const partials: [number, number, number, boolean][] = [
    [hz, 0.42, -0.85, false], // core tone, left
    [hz + 4, 0.42, 0.85, false], // +4 Hz on the right: gentle binaural shimmer (best with headphones)
    [hz * 2, 0.12, 0, true], // octave above: makes the tone audible on small phone speakers
    [hz * 1.5, 0.1, 0, true], // perfect fifth: choir-like pad
    [hz / 2, 0.1, 0, false], // warm drone below (felt on headphones)
    [hz * 3, 0.035, 0, true], // airy shimmer
  ]
  for (const [f, g, pan, swell] of partials) {
    const step = (TAU * f) / RATE
    const gl = g * Math.min(1, 1 - pan)
    const gr = g * Math.min(1, 1 + pan)
    for (let i = 0; i < n; i++) {
      // One slow swell per loop (0.1 Hz) — seamless because it is exactly one cycle.
      const breath = swell ? 0.55 + 0.45 * Math.sin((TAU * i) / n) : 1
      const s = Math.sin(step * i) * breath
      L[i] += s * gl
      R[i] += s * gr
    }
  }
  // Circular echo (wraps around the loop, so it stays seamless): a soft "cathedral" tail.
  for (const [delaySec, amt] of [
    [0.37, 0.28],
    [0.73, 0.18],
  ] as const) {
    const d = Math.round(delaySec * RATE)
    const l0 = L.slice()
    const r0 = R.slice()
    for (let i = 0; i < n; i++) {
      const j = (i - d + n) % n
      L[i] += r0[j] * amt // cross-feed for width
      R[i] += l0[j] * amt
    }
  }
  // Normalize to a comfortable but clearly audible peak.
  let peak = 0
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]))
  const k = 0.89 / (peak || 1)
  for (let i = 0; i < n; i++) {
    L[i] *= k
    R[i] *= k
  }
  return [L, R]
}

function toWav([L, R]: [Float32Array, Float32Array]): Blob {
  const n = L.length
  const buf = new ArrayBuffer(44 + n * 4)
  const v = new DataView(buf)
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  str(0, 'RIFF')
  v.setUint32(4, 36 + n * 4, true)
  str(8, 'WAVE')
  str(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true) // PCM
  v.setUint16(22, 2, true) // stereo
  v.setUint32(24, RATE, true)
  v.setUint32(28, RATE * 4, true)
  v.setUint16(32, 4, true)
  v.setUint16(34, 16, true)
  str(36, 'data')
  v.setUint32(40, n * 4, true)
  let o = 44
  for (let i = 0; i < n; i++) {
    v.setInt16(o, Math.max(-1, Math.min(1, L[i])) * 0x7fff, true)
    v.setInt16(o + 2, Math.max(-1, Math.min(1, R[i])) * 0x7fff, true)
    o += 4
  }
  return new Blob([buf], { type: 'audio/wav' })
}

const urls = new Map<string, string>()
const urlFor = (t: SoundTrack) => {
  let url = urls.get(t.id)
  if (!url) {
    url = URL.createObjectURL(toWav(render(t.hz)))
    urls.set(t.id, url)
  }
  return url
}

let audio: HTMLAudioElement | null = null
let fadeTimer: number | undefined
let target = 0.7

/** iPhone/iPad ignore element.volume (only the hardware buttons change it). */
export const canSetVolume = (() => {
  if (typeof Audio === 'undefined') return true
  const a = new Audio()
  a.volume = 0.5
  return a.volume === 0.5
})()

function fadeTo(to: number, seconds: number, done?: () => void) {
  window.clearInterval(fadeTimer)
  const el = audio
  if (!el || !canSetVolume || seconds <= 0) {
    if (el && canSetVolume) el.volume = to
    done?.()
    return
  }
  const from = el.volume
  const start = performance.now()
  fadeTimer = window.setInterval(() => {
    const p = Math.min(1, (performance.now() - start) / (seconds * 1000))
    el.volume = from + (to - from) * p
    if (p >= 1) {
      window.clearInterval(fadeTimer)
      done?.()
    }
  }, 40)
}

/** Start a track. Must be called from a tap/click (browsers block autoplay otherwise). */
export async function playSound(track: SoundTrack, volume = target): Promise<boolean> {
  target = volume
  stopSound(0)
  const el = new Audio(urlFor(track))
  el.loop = true
  el.preload = 'auto'
  el.setAttribute('playsinline', '')
  if (canSetVolume) el.volume = 0
  audio = el
  // Let Web Audio and media play through the silent switch where supported (Safari 16.4+).
  const nav = navigator as Navigator & { audioSession?: { type: string } }
  if (nav.audioSession) nav.audioSession.type = 'playback'
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${track.title} · ${track.hz} Hz`,
      artist: 'Ancient Tarot of the Angels',
      album: 'Sacred Angelic Sounds',
    })
  }
  try {
    await el.play()
  } catch {
    if (audio === el) audio = null
    return false
  }
  fadeTo(volume, 2.5)
  return true
}

export function stopSound(fadeSeconds = 1.2) {
  const el = audio
  if (!el) return
  audio = null
  const finish = () => {
    el.pause()
    el.removeAttribute('src')
    el.load()
  }
  if (!canSetVolume || fadeSeconds <= 0) return finish()
  // Fade this element out without touching a newer one.
  const from = el.volume
  const start = performance.now()
  const t = window.setInterval(() => {
    const p = Math.min(1, (performance.now() - start) / (fadeSeconds * 1000))
    el.volume = from * (1 - p)
    if (p >= 1) {
      window.clearInterval(t)
      finish()
    }
  }, 40)
}

export function setVolume(volume: number) {
  target = volume
  if (audio && canSetVolume) {
    window.clearInterval(fadeTimer)
    audio.volume = volume
  }
}
