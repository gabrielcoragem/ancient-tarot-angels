/** Angelic sound meditations synthesized in the browser (no audio files needed). */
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

type Engine = {
  ctx: AudioContext
  master: GainNode
  nodes: AudioScheduledSourceNode[]
}

let engine: Engine | null = null

export function stopSound(fadeSeconds = 1.5) {
  if (!engine) return
  const { ctx, master, nodes } = engine
  const now = ctx.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(0, now + fadeSeconds)
  const old = engine
  engine = null
  setTimeout(() => {
    nodes.forEach((n) => {
      try {
        n.stop()
      } catch {
        /* already stopped */
      }
    })
    old.ctx.close()
  }, fadeSeconds * 1000 + 100)
}

export function playSound(track: SoundTrack, volume = 0.5) {
  stopSound(0.3)
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)

  // Soft reverb-like tail with a feedback delay
  const delay = ctx.createDelay()
  delay.delayTime.value = 0.35
  const feedback = ctx.createGain()
  feedback.gain.value = 0.35
  const wet = ctx.createGain()
  wet.gain.value = 0.25
  delay.connect(feedback).connect(delay)
  delay.connect(wet).connect(master)

  const merger = ctx.createChannelMerger(2)
  merger.connect(master)
  merger.connect(delay)

  const nodes: AudioScheduledSourceNode[] = []
  const voice = (freq: number, gain: number, channel: 0 | 1 | 'both', type: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = freq
    const g = ctx.createGain()
    g.gain.value = gain
    osc.connect(g)
    if (channel === 'both') {
      g.connect(merger, 0, 0)
      g.connect(merger, 0, 1)
    } else {
      g.connect(merger, 0, channel)
    }
    osc.start()
    nodes.push(osc)
    return g
  }

  // Core tone with a gentle 4 Hz binaural shimmer (best with headphones)
  voice(track.hz, 0.18, 0)
  voice(track.hz + 4, 0.18, 1)
  // Warm drone an octave below and a perfect fifth for a choir-like pad
  voice(track.hz / 2, 0.12, 'both')
  const fifth = voice(track.hz * 1.5, 0.04, 'both', 'triangle')

  // Slow "breathing" swell on the fifth
  const lfo = ctx.createOscillator()
  lfo.frequency.value = 0.08
  const lfoGain = ctx.createGain()
  lfoGain.gain.value = 0.03
  lfo.connect(lfoGain).connect(fifth.gain)
  lfo.start()
  nodes.push(lfo)

  master.gain.linearRampToValueAtTime(volume * 0.6, ctx.currentTime + 3)
  engine = { ctx, master, nodes }
}

export function setVolume(volume: number) {
  if (!engine) return
  const { ctx, master } = engine
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.linearRampToValueAtTime(volume * 0.6, ctx.currentTime + 0.2)
}
