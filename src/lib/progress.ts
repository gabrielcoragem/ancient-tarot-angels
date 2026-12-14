import { useStored, type GuideEntry } from './storage'
import { todayKey } from './rng'
import { LESSONS } from '../data/lessons'
import type { IconName } from '../components/Icon'

export const READING_TOTAL = 6

export const JOURNEY: string[] = [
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

/** Consecutive days (ending today, or yesterday if today is not revealed yet) with the daily card revealed. */
export function streakOf(days: string[]): number {
  const set = new Set(days)
  const d = new Date()
  if (!set.has(todayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (set.has(todayKey(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

export type Counts = {
  reading: number
  journey: number
  streak: number
  questions: number
  lessons: number
  favorites: number
  surprise: boolean
  dailyTotal: number
}

export type Achievement = { id: string; title: string; desc: string; icon: IconName; test: (c: Counts) => boolean }

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-light', title: 'First Light', desc: 'Reveal your first card of the day', icon: 'sparkle', test: (c) => c.dailyTotal >= 1 },
  { id: 'full-spread', title: 'The Full Spread', desc: 'Reveal all 6 cards of your reading', icon: 'cards', test: (c) => c.reading >= READING_TOTAL },
  { id: 'seeker', title: 'Seeker', desc: 'Ask the Guide 3 questions', icon: 'candle', test: (c) => c.questions >= 3 },
  { id: 'devoted', title: 'Devoted', desc: 'Keep a 7-day daily card streak', icon: 'flame', test: (c) => c.streak >= 7 },
  { id: 'student', title: 'Student of the Angels', desc: 'Finish 4 Academy lessons', icon: 'book', test: (c) => c.lessons >= 4 },
  { id: 'prayerful', title: 'Heart of Prayer', desc: 'Save 3 prayers to favorites', icon: 'heart', test: (c) => c.favorites >= 3 },
  { id: 'gift', title: 'Gift Received', desc: 'Open your special surprise', icon: 'gift', test: (c) => c.surprise },
  { id: 'harvest', title: 'The Harvest', desc: 'Complete the 21-Day Journey', icon: 'trophy', test: (c) => c.journey >= JOURNEY.length },
]

/** Live progress counters, kept in sync with localStorage. */
export function useCounts(): Counts {
  const [reading] = useStored<number>('readingProgress', 0)
  const [daily] = useStored<string[]>('dailyRevealed', [])
  const [history] = useStored<GuideEntry[]>('guideHistory', [])
  const [journey] = useStored<number[]>('journeyDone', [])
  const [lessons] = useStored<string[]>('lessonsDone', [])
  const [favorites] = useStored<string[]>('favoritePrayers', [])
  const [surprise] = useStored<boolean>('surpriseOpened', false)
  return {
    reading: Math.min(reading, READING_TOTAL),
    journey: journey.length,
    streak: streakOf(daily),
    questions: history.length,
    lessons: lessons.filter((id) => LESSONS.some((l) => l.id === id)).length,
    favorites: favorites.length,
    surprise,
    dailyTotal: daily.length,
  }
}
