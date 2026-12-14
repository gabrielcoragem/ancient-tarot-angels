import { MAJOR_ARCANA, cardById, type TarotCard } from '../data/cards'
import { GUARDIAN_ANGELS } from '../data/angels'
import { seededShuffle, todayKey, hashString } from './rng'
import type { Profile } from './storage'

export const firstName = (p: Profile) => p.name.trim().split(/\s+/)[0] || 'friend'

const seedOf = (p: Profile) => `${p.name.trim().toLowerCase()}|${p.birthDate}|${p.email.trim().toLowerCase()}`

/** The four cards from the opening reading (video). */
export const OPENING_CARDS = [
  { position: 'Your Past', card: cardById(10) },
  { position: 'Your Present', card: cardById(1) },
  { position: 'Your Crossroads', card: cardById(16) },
  { position: 'Your Guide', card: cardById(9) },
]

export type SpreadPosition = {
  key: string
  position: string
  question: string
  card: TarotCard
  interpretation: string
}

export type FullReading = {
  positions: SpreadPosition[]
  window: { from: string; to: string; label: string }
  prayer: string
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function favoredWindow(p: Profile, card: TarotCard) {
  // A personal "favored period" derived from the abundance card and birth date.
  const offset = 1 + ((hashString(seedOf(p)) + card.id) % 3) // 1–3 months from joining
  const start = new Date(p.joinedAt)
  start.setDate(1)
  start.setMonth(start.getMonth() + offset)
  const end = new Date(start)
  end.setMonth(end.getMonth() + 1)
  return {
    from: `${MONTHS[start.getMonth()]} ${start.getFullYear()}`,
    to: `${MONTHS[end.getMonth()]} ${end.getFullYear()}`,
    label: `${MONTHS[start.getMonth()]} – ${MONTHS[end.getMonth()]}`,
  }
}

export function buildFullReading(p: Profile): FullReading {
  const name = firstName(p)
  const pool = MAJOR_ARCANA.filter((c) => ![1, 9, 10, 16].includes(c.id))
  const [strength, abundance, relationship, release, blessing, outcome] = seededShuffle(pool, seedOf(p))
  const win = favoredWindow(p, abundance)

  const positions: SpreadPosition[] = [
    {
      key: 'tower',
      position: 'The Meaning of Your Sideways Tower',
      question: 'Which way is your crossroads turning?',
      card: strength,
      interpretation: `${name}, the Tower fell on its side because your future has not been decided for you — it is still being written by your choices. The Angel Tarot answers with ${strength.name}: ${strength.message} This is the energy that tips your Tower toward liberation instead of repetition. ${strength.advice}`,
    },
    {
      key: 'abundance',
      position: 'Your Path to Abundance',
      question: 'Where is your financial breakthrough coming from?',
      card: abundance,
      interpretation: `${abundance.name} governs your abundance. ${abundance.abundance} Your most favored window to act on money matters is ${win.label}. Use this period to start, ask, apply, organize or negotiate — the cards show the energy is in your favor when your effort meets the moment.`,
    },
    {
      key: 'relationship',
      position: 'The Relationship Being Revealed',
      question: 'Which bond is transforming — or asking to be released?',
      card: relationship,
      interpretation: `There is one relationship in your life the angels want you to look at honestly. ${relationship.name} speaks: ${relationship.love} Ask yourself: does this bond give back the love you give? If yes, it is ready to deepen. If not, you are allowed to step back with grace.`,
    },
    {
      key: 'release',
      position: 'What You Must Release',
      question: 'What has been keeping the good things out?',
      card: release,
      interpretation: `${release.name} shows what you have carried for too long. ${release.message} The protection you built after being let down kept you safe — but it also kept blessings from getting in. ${release.advice}`,
    },
    {
      key: 'blessing',
      position: 'The Blessing Already on Its Way',
      question: 'What is the universe preparing for you?',
      card: blessing,
      interpretation: `${blessing.name} reveals a blessing in motion: ${blessing.message} Watch for it in small signs — a call, an invitation, an idea that will not leave you alone.`,
    },
    {
      key: 'outcome',
      position: 'Your Next Chapter',
      question: 'Where does this path lead when you walk it?',
      card: outcome,
      interpretation: `When you follow the guidance of this reading, ${outcome.name} marks the chapter ahead: ${outcome.keywords.join(', ').toLowerCase()}. ${outcome.message} You are not here by accident, ${name}. The wheel is turning — and this time, it turns with you.`,
    },
  ]

  const prayer = `Angels of light, I come to you as ${name}.
Through ${strength.name}, give me the ${strength.keywords[0].toLowerCase()} to choose my path with an open heart.
Through ${abundance.name}, guide my hands toward honest abundance and the wisdom to care for it.
Through ${relationship.name}, heal my heart and surround me with people who truly see me.
I release ${release.keywords[0].toLowerCase() === 'attachment' ? 'what binds me' : 'what weighs on me'}, and I make room for ${blessing.keywords[0].toLowerCase()}.
I am ready to receive. I am ready to grow. I am ready for my next chapter.
Amen.`

  return { positions, window: win, prayer }
}

export function dailyCard(p: Profile, date = new Date()): TarotCard {
  const [card] = seededShuffle(MAJOR_ARCANA, `${seedOf(p)}|daily|${todayKey(date)}`)
  return card
}

export function guardianAngel(p: Profile) {
  const month = Number(p.birthDate.split('-')[1] || '1')
  return GUARDIAN_ANGELS[(month - 1 + 12) % 12]
}

export const GUIDE_AREAS = ['Love', 'Money', 'Family', 'Health', 'Purpose', 'A decision'] as const

export function guideAnswer(card: TarotCard, area: string, name: string) {
  const focus =
    area === 'Love' || area === 'Family'
      ? card.love
      : area === 'Money'
        ? card.abundance
        : card.message
  return {
    opening: `${name}, for your question about ${area.toLowerCase()}, the angels placed ${card.name} on the table.`,
    focus,
    advice: card.advice,
  }
}
