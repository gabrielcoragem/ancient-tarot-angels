export type TarotCard = {
  id: number
  name: string
  numeral: string
  glyph: string
  keywords: string[]
  message: string
  love: string
  abundance: string
  advice: string
}

export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 0,
    name: 'The Fool',
    numeral: '0',
    glyph: '✧',
    keywords: ['New beginnings', 'Trust', 'Freedom'],
    message:
      'A fresh chapter is opening. The Fool steps forward without carrying the weight of the past — the angels invite you to do the same.',
    love: 'Let love surprise you. Release the old script about how it "should" look and stay open to a new kind of connection.',
    abundance: 'A new idea or opportunity is near. Take the first small step instead of waiting for the perfect moment.',
    advice: 'Begin before you feel ready. Courage grows with movement.',
  },
  {
    id: 1,
    name: 'The Magician',
    numeral: 'I',
    glyph: '∞',
    keywords: ['Willpower', 'Manifestation', 'Skill'],
    message:
      'Everything you need is already in your hands. Your spirit, body, mind and heart are the four tools that turn intention into reality.',
    love: 'Speak your feelings clearly. The way you talk to yourself shapes the love you allow in.',
    abundance: 'Use the skills you already have. A plan put into action this week carries extra energy.',
    advice: 'Be gentle with your inner voice — it is the wand you create with.',
  },
  {
    id: 2,
    name: 'The High Priestess',
    numeral: 'II',
    glyph: '☾',
    keywords: ['Intuition', 'Mystery', 'Inner voice'],
    message:
      'Your intuition is speaking louder than usual. The answers you seek are not outside — they are in the quiet space within.',
    love: 'Trust what you feel, not only what is said. A quiet truth is ready to be acknowledged.',
    abundance: 'Pause before big decisions. Sleep on it; your inner knowing will guide the right choice.',
    advice: 'Spend a few minutes in silence today and listen.',
  },
  {
    id: 3,
    name: 'The Empress',
    numeral: 'III',
    glyph: '♀',
    keywords: ['Abundance', 'Nurturing', 'Creation'],
    message:
      'A season of growth is arriving. Like a garden in spring, what you nurture now will bloom in its own time.',
    love: 'Receive as much as you give. You deserve to be cared for, too.',
    abundance: 'Abundance flows when you care for what you already have. Tend your resources with love.',
    advice: 'Nourish yourself first — rest, beauty and nature restore your power.',
  },
  {
    id: 4,
    name: 'The Emperor',
    numeral: 'IV',
    glyph: '♔',
    keywords: ['Structure', 'Stability', 'Protection'],
    message:
      'Order brings peace. The Emperor asks you to build firm foundations so your dreams have somewhere solid to stand.',
    love: 'Healthy boundaries make love stronger. Saying "no" can be an act of self-respect.',
    abundance: 'Organize your finances: one clear list, one clear plan. Structure invites stability.',
    advice: 'Take authority over your own life — you are allowed to lead.',
  },
  {
    id: 5,
    name: 'The Hierophant',
    numeral: 'V',
    glyph: '⚜',
    keywords: ['Wisdom', 'Tradition', 'Guidance'],
    message:
      'Seek wisdom from those who walked the road before you. Faith and tradition can be a lantern on uncertain nights.',
    love: 'Shared values are the roots of lasting love. Look for depth, not only sparks.',
    abundance: 'Learn before you leap. A mentor, a course or good advice will save you time and money.',
    advice: 'Return to a spiritual practice that once brought you peace.',
  },
  {
    id: 6,
    name: 'The Lovers',
    numeral: 'VI',
    glyph: '♡',
    keywords: ['Union', 'Choice', 'Harmony'],
    message:
      'A meaningful choice is before you. Choose what aligns with your heart and your values — not what fear suggests.',
    love: 'A bond is deepening or asking to be clarified. Honest conversation brings you closer.',
    abundance: 'Partnerships favor you now. Two people with the same goal go further than one.',
    advice: 'When in doubt, choose the path that lets you respect yourself.',
  },
  {
    id: 7,
    name: 'The Chariot',
    numeral: 'VII',
    glyph: '⚔',
    keywords: ['Determination', 'Victory', 'Momentum'],
    message:
      'Victory comes through focus. Gather your scattered energies and point them in one direction.',
    love: 'Take initiative. Love responds to clear intention.',
    abundance: 'Momentum is building. Keep going even when progress feels slow.',
    advice: 'Choose one goal for this week and move toward it every day.',
  },
  {
    id: 8,
    name: 'Strength',
    numeral: 'VIII',
    glyph: '♌',
    keywords: ['Courage', 'Compassion', 'Inner power'],
    message:
      'True strength is gentle. You have survived so much — your resilience is a quiet, holy power.',
    love: 'Patience and tenderness heal more than force. Soften, and let love soften you.',
    abundance: 'Steady, calm effort wins. Do not let anxiety rush your decisions.',
    advice: 'Treat your fears the way you would comfort a frightened friend.',
  },
  {
    id: 9,
    name: 'The Hermit',
    numeral: 'IX',
    glyph: '✦',
    keywords: ['Guidance', 'Reflection', 'Inner light'],
    message:
      'The Hermit holds up a lantern on the mountain path. You are being guided — step by step, one light at a time.',
    love: 'Time alone is not loneliness. Knowing yourself prepares you for deeper love.',
    abundance: 'Reflect before you spend or invest. Clarity is worth more than speed.',
    advice: 'Follow the light you can see, even if it only shows the next step.',
  },
  {
    id: 10,
    name: 'Wheel of Fortune',
    numeral: 'X',
    glyph: '☸',
    keywords: ['Cycles', 'Destiny', 'Turning point'],
    message:
      'The wheel is turning. Difficult seasons do not last forever — life, like a river, always moves forward.',
    love: 'A cycle in your love life is completing. Something better can now enter.',
    abundance: 'Luck favors those who stay prepared. Be ready when the door opens.',
    advice: 'What you send out returns to you. Plant kindness everywhere.',
  },
  {
    id: 11,
    name: 'Justice',
    numeral: 'XI',
    glyph: '⚖',
    keywords: ['Truth', 'Balance', 'Fairness'],
    message:
      'Balance is being restored. Truth comes to light and fairness finds its way back to you.',
    love: 'Give and receive in equal measure. Balance is the foundation of a healthy bond.',
    abundance: 'Review contracts, bills and agreements. Clarity protects your resources.',
    advice: 'Be honest with yourself about what you truly need.',
  },
  {
    id: 12,
    name: 'The Hanged One',
    numeral: 'XII',
    glyph: '⟁',
    keywords: ['Surrender', 'New perspective', 'Pause'],
    message:
      'A pause is not a defeat. Looking at your situation from a new angle reveals what was hidden.',
    love: 'Let go of the need to control the outcome. Surrender makes space for grace.',
    abundance: 'Wait before acting. A better opportunity becomes visible with patience.',
    advice: 'Change the question, and a new answer appears.',
  },
  {
    id: 13,
    name: 'Death',
    numeral: 'XIII',
    glyph: '❀',
    keywords: ['Transformation', 'Endings', 'Rebirth'],
    message:
      'One chapter closes so another can begin. This card speaks of transformation, not loss — a rebirth is underway.',
    love: 'Release what no longer nourishes you. Your heart is making room.',
    abundance: 'End an old habit that drains your resources. A cleaner start awaits.',
    advice: 'Honor what was, then let it go with gratitude.',
  },
  {
    id: 14,
    name: 'Temperance',
    numeral: 'XIV',
    glyph: '♒',
    keywords: ['Healing', 'Patience', 'Harmony'],
    message:
      'An angel pours water between two cups — healing is happening gently, in the right measure, at the right pace.',
    love: 'Middle ground brings peace. Meet others halfway, and ask them to meet you too.',
    abundance: 'Moderation builds wealth. Small consistent steps beat big sudden ones.',
    advice: 'Breathe deeply three times before reacting today.',
  },
  {
    id: 15,
    name: 'The Devil',
    numeral: 'XV',
    glyph: '⛓',
    keywords: ['Attachment', 'Release', 'Awareness'],
    message:
      'Notice the chains — most of them are loose. Awareness of what binds you is the first step to freedom.',
    love: 'Recognize patterns that keep you small. You deserve love without fear.',
    abundance: 'Watch impulsive spending and promises that sound too good. Protect your peace.',
    advice: 'Name one habit you are ready to release.',
  },
  {
    id: 16,
    name: 'The Tower',
    numeral: 'XVI',
    glyph: 'ϟ',
    keywords: ['Breakthrough', 'Awakening', 'Change'],
    message:
      'What was built on false beliefs falls so something true can rise. The Tower clears the ground for your breakthrough.',
    love: 'Sudden honesty can shake things up — and set you free.',
    abundance: 'An unexpected change may redirect your path. Stay flexible; it leads somewhere new.',
    advice: 'Let go of the belief that you must hold everything together alone.',
  },
  {
    id: 17,
    name: 'The Star',
    numeral: 'XVII',
    glyph: '★',
    keywords: ['Hope', 'Renewal', 'Faith'],
    message:
      'After the storm comes the Star. Hope returns, and the universe reminds you that you are deeply loved.',
    love: 'Healing opens the heart. Love that feels peaceful is on its way.',
    abundance: 'Renewal is coming. Keep your faith and your effort together.',
    advice: 'Write down one wish tonight and look at the sky.',
  },
  {
    id: 18,
    name: 'The Moon',
    numeral: 'XVIII',
    glyph: '☽',
    keywords: ['Dreams', 'Intuition', 'Uncertainty'],
    message:
      'Not everything is clear yet, and that is all right. Your dreams carry messages — pay attention to them.',
    love: 'Ask instead of assuming. Fear can paint shadows that are not real.',
    abundance: 'Avoid decisions based on fear. Wait for more light before committing.',
    advice: 'Keep a notebook by your bed and write your dreams down.',
  },
  {
    id: 19,
    name: 'The Sun',
    numeral: 'XIX',
    glyph: '☀',
    keywords: ['Joy', 'Success', 'Vitality'],
    message:
      'Warmth and joy shine on you. The Sun is one of the brightest cards — success and clarity are within reach.',
    love: 'Happiness shared grows. Let yourself be seen as you truly are.',
    abundance: 'Your efforts become visible. Recognition and good news are favored.',
    advice: 'Do one thing today purely because it makes you happy.',
  },
  {
    id: 20,
    name: 'Judgement',
    numeral: 'XX',
    glyph: '♫',
    keywords: ['Awakening', 'Calling', 'Renewal'],
    message:
      'A calling is rising within you. This is a moment to forgive the past and answer who you are becoming.',
    love: 'Forgiveness — of others and yourself — frees your heart for what is next.',
    abundance: 'A second chance appears. Say yes to what aligns with your purpose.',
    advice: 'Forgive one old mistake of your own today.',
  },
  {
    id: 21,
    name: 'The World',
    numeral: 'XXI',
    glyph: '◯',
    keywords: ['Completion', 'Wholeness', 'Fulfillment'],
    message:
      'A cycle completes in wholeness. You are arriving at a place of fulfillment you have worked hard for.',
    love: 'Love feels whole when you feel whole. Celebrate how far you have come.',
    abundance: 'A goal is reaching completion. Celebrate, then set the next intention.',
    advice: 'Look back with gratitude at everything you have overcome.',
  },
]

export const cardById = (id: number) => MAJOR_ARCANA.find((c) => c.id === id)!
