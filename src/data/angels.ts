export type GuardianAngel = {
  name: string
  title: string
  color: string
  gift: string
  message: string
  ritual: string
}

/** One guardian angel per month of birth — the "special surprise" bonus. */
export const GUARDIAN_ANGELS: GuardianAngel[] = [
  {
    name: 'Gabriel',
    title: 'Angel of Messages & New Beginnings',
    color: '#f4e7c3',
    gift: 'Clarity and courage to begin again',
    message:
      'Gabriel brings news and fresh starts. When you feel stuck, Gabriel reminds you that every day carries a new message — you only need to listen.',
    ritual: 'Light a white candle on Mondays and write one intention for the week.',
  },
  {
    name: 'Barachiel',
    title: 'Angel of Blessings',
    color: '#f7c6d0',
    gift: 'Unexpected blessings and good fortune',
    message:
      'Barachiel scatters blessings like rose petals. Your gratitude is the magnet that draws them to you.',
    ritual: 'Each night, name three blessings out loud before sleeping.',
  },
  {
    name: 'Jophiel',
    title: 'Angel of Beauty & Wisdom',
    color: '#ffe48a',
    gift: 'Seeing beauty and wisdom in every situation',
    message:
      'Jophiel helps you see your life with gentler eyes. Beauty and wisdom are everywhere once you slow down.',
    ritual: 'Bring one fresh flower or plant into your home this week.',
  },
  {
    name: 'Chamuel',
    title: 'Angel of Love & Relationships',
    color: '#f9b4c7',
    gift: 'Healing relationships and finding lost things',
    message:
      'Chamuel guards the heart. Ask for help mending a relationship — or for the strength to release one that hurts you.',
    ritual: 'Write a kind letter to yourself, as if from someone who loves you dearly.',
  },
  {
    name: 'Raphael',
    title: 'Angel of Healing',
    color: '#9ee3b5',
    gift: 'Physical and emotional healing',
    message:
      'Raphael is the healer of body and soul. Rest is not laziness — it is how healing happens.',
    ritual: 'Take a slow walk outdoors and breathe deeply for five minutes.',
  },
  {
    name: 'Uriel',
    title: 'Angel of Light & Wisdom',
    color: '#ffb36b',
    gift: 'Solutions and inner illumination',
    message:
      'Uriel lights the dark room of confusion. When you cannot see the way, ask for one clear idea — it will come.',
    ritual: 'Before a decision, sit in silence for three minutes holding the question.',
  },
  {
    name: 'Michael',
    title: 'Angel of Protection & Courage',
    color: '#8fb6ff',
    gift: 'Protection and fearless strength',
    message:
      'Michael stands beside you with his shield. You are stronger and safer than your fears suggest.',
    ritual: 'Visualize a circle of blue light around you each morning.',
  },
  {
    name: 'Ariel',
    title: 'Angel of Nature & Provision',
    color: '#b9e6a0',
    gift: 'Abundance and connection to nature',
    message:
      'Ariel watches over the earth and its gifts. Abundance grows the way gardens do — with patience and care.',
    ritual: 'Plant a seed or care for a plant as a symbol of your intentions.',
  },
  {
    name: 'Zadkiel',
    title: 'Angel of Mercy & Forgiveness',
    color: '#c7a6ff',
    gift: 'Forgiveness and emotional freedom',
    message:
      'Zadkiel helps you lay down old resentments. Forgiveness is a gift you give your own heart.',
    ritual: 'Write down an old hurt, then tear the paper and let it go.',
  },
  {
    name: 'Haniel',
    title: 'Angel of Grace & Intuition',
    color: '#d9d4ff',
    gift: 'Grace, intuition and inner harmony',
    message:
      'Haniel moves with the moon. Your intuition is a sacred compass — trust the quiet voice inside.',
    ritual: 'On the full moon, write what you are ready to release.',
  },
  {
    name: 'Raguel',
    title: 'Angel of Harmony & Justice',
    color: '#a5e8ec',
    gift: 'Harmony in relationships and fairness',
    message:
      'Raguel restores balance where there is conflict. Peace is possible, and you deserve fair treatment.',
    ritual: 'Reach out to someone you miss with a simple, kind message.',
  },
  {
    name: 'Metatron',
    title: 'Angel of Purpose & Spiritual Growth',
    color: '#ffd36e',
    gift: 'Clarity of purpose and spiritual growth',
    message:
      'Metatron helps you remember why you are here. Your life has meaning, even in its quiet moments.',
    ritual: 'Journal for ten minutes on: "What would I do if I were not afraid?"',
  },
]
