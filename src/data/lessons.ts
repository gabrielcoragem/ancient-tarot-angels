export type Lesson = {
  id: string
  title: string
  minutes: number
  summary: string
  body: string[]
  practice: string
}

export const LESSONS: Lesson[] = [
  {
    id: "how-angel-tarot-speaks",
    title: "How the Angel Tarot Speaks to You",
    minutes: 3,
    summary: "Learn how the cards work as a gentle mirror for your heart and a doorway to angelic guidance.",
    body: [
      "The Angel Tarot is not about fortune telling or fixed fate. It is a tool for reflection, a quiet conversation between your heart, your intuition and the loving guidance around you.",
      "Each card carries a picture, a name and a feeling. When you draw a card, notice what catches your eye first. Often the detail that speaks to you is the message you most need today.",
      "The cards speak in symbols, like dreams do. A sun may speak of joy, a moon of mystery, a star of hope. You do not need to memorize every meaning to understand them.",
      "Your own life gives each card its meaning. The same card can mean something a little different for you than for someone else, and that is how it should be.",
      "Think of every reading as an invitation, not a verdict. You always have free will, and your choices shape your path.",
    ],
    practice: "Draw one card today and write down the first word or feeling that comes to you.",
  },
  {
    id: "asking-the-right-question",
    title: "Asking the Right Question",
    minutes: 3,
    summary: "Discover how a clear, open question leads to a clearer and more helpful reading.",
    body: [
      "The question you ask shapes the answer you receive. A clear and heartfelt question helps the cards speak more clearly to you.",
      "Open questions work best. Instead of asking 'Will he call me?', try 'What do I need to know about this relationship?' This puts the power back in your hands.",
      "Focus on what you can learn or do. Questions that begin with 'How can I' or 'What should I understand about' invite guidance you can act on.",
      "Keep your question about your own path. Readings are most helpful when they focus on your choices rather than trying to control someone else.",
      "Before you shuffle, say your question out loud or write it down. This simple step brings your focus and intention together.",
    ],
    practice: "Rewrite one yes-or-no question into an open question that begins with 'How can I' or 'What do I need to know'.",
  },
  {
    id: "preparing-sacred-space",
    title: "Preparing Your Sacred Space",
    minutes: 3,
    summary: "Create a calm, peaceful space that helps you feel connected during your readings.",
    body: [
      "A sacred space does not need to be large or fancy. A quiet corner, a clean table or even your favorite chair can become a place of peace.",
      "Begin by clearing away clutter. A tidy space helps your mind feel calm and open.",
      "You may light a candle, place a small cross, a crystal, a flower or a photo of a loved one nearby. Choose items that bring you comfort and remind you of your faith.",
      "Take a few deep breaths before you begin. Invite your guardian angels to be with you, and ask that only love and light guide your reading.",
      "When you finish, thank your angels and gently put your cards away. This simple ritual helps you begin and end each reading with peace.",
    ],
    practice: "Choose one small spot in your home and place one meaningful item there for your readings.",
  },
  {
    id: "major-arcana-journey",
    title: "The Major Arcana Journey",
    minutes: 5,
    summary: "Follow the Fool through the 22 Major Arcana cards as a story of the soul's growth.",
    body: [
      "The 22 Major Arcana cards tell one beautiful story, often called the Fool's Journey. The Fool, card 0, is a soul setting out on a new adventure with an open heart.",
      "Early in the journey, the Fool meets teachers and guides. The Magician shows the power of intention, the High Priestess the gift of intuition, the Empress the beauty of nurturing, and the Emperor the strength of structure.",
      "In the middle of the journey, the Fool faces lessons of the heart and spirit. The Lovers speak of choices, Strength of gentle courage, the Hermit of quiet wisdom, and the Wheel of Fortune of life's changing seasons.",
      "Then come the deeper tests. The Hanged One teaches surrender, Death speaks of endings that make room for new life, and the Tower shows how sudden change can clear the way for truth.",
      "After the storm comes light. The Star brings hope, the Moon teaches trust in uncertain times, and the Sun brings joy and clarity.",
      "At the end, Judgement invites the Fool to rise renewed, and the World celebrates completion. Then the journey begins again, because growth never truly ends.",
      "When a Major Arcana card appears in your reading, ask yourself where you are in your own journey. Each card is a step on the path of your soul.",
    ],
    practice: "Look through the 22 cards and choose the one that feels most like where you are in life right now.",
  },
  {
    id: "reversed-cards",
    title: "Reversed Cards Are Not Bad News",
    minutes: 3,
    summary: "Understand reversed cards as gentle invitations to look inward, not as warnings.",
    body: [
      "Many people feel nervous when a card appears upside down. Please be at peace: a reversed card is not a bad omen or a punishment.",
      "A reversed card often shows energy that is blocked, delayed or turned inward. It may point to something that needs a little more attention or healing.",
      "Sometimes a reversed card means a lesson is almost learned, or that you are moving out of a difficult season. It can be a sign of change in progress.",
      "Ask yourself, 'What is asking for my care here?' This gentle question turns a reversed card into a helpful message.",
      "Remember, every card carries love and guidance. Upright or reversed, the angels speak to help you grow, never to frighten you.",
    ],
    practice: "Think of one area of your life that feels a little stuck, and write one kind step you could take to help it flow.",
  },
  {
    id: "signs-from-angels",
    title: "Recognizing Signs from Your Angels",
    minutes: 4,
    summary: "Learn to notice feathers, numbers, coins, dreams and other gentle signs of loving guidance.",
    body: [
      "Many people believe the angels speak in quiet, simple ways. Their signs are often small, gentle and personal, and they tend to appear when you need comfort most.",
      "Feathers are one of the most loved signs. Finding a white feather in an unusual place can feel like a reminder that you are watched over and loved.",
      "Repeating numbers like 111, 444 or 1111 may catch your eye on clocks, receipts or license plates. Many see these as a gentle nudge to pay attention to your thoughts.",
      "Coins found in unexpected places, especially pennies and dimes, are often seen as a sign of care and provision from above or from a loved one who has passed.",
      "Dreams can also carry messages. Keep a notebook by your bed and write down any dream that leaves you feeling peaceful, guided or comforted.",
      "Most of all, trust the feeling. A true sign usually brings a sense of peace, warmth or hope, never fear.",
    ],
    practice: "Ask your angels for a sign today, then keep your eyes and heart open for the next three days.",
  },
  {
    id: "protecting-your-energy",
    title: "Protecting Your Energy After a Reading",
    minutes: 3,
    summary: "Simple ways to close a reading, ground yourself and keep your heart feeling peaceful.",
    body: [
      "A reading can stir up feelings, memories and hopes. It is natural to feel tender afterward, so take a moment to care for yourself.",
      "Close every reading with gratitude. A simple 'Thank you, angels, for your guidance' helps your heart feel complete.",
      "Ground yourself by placing your feet flat on the floor and taking three slow breaths. You may also drink a glass of water or step outside for fresh air.",
      "Many people imagine a soft circle of white or golden light around them, or ask Archangel Michael to stand guard. Choose whatever brings you a sense of safety and peace.",
      "If a reading leaves you feeling worried, remember that the cards show possibilities, not fixed outcomes. Return to prayer, rest and the people who love you.",
    ],
    practice: "After your next reading, take three slow breaths and say a short prayer of thanks.",
  },
  {
    id: "reading-into-action",
    title: "Turning a Reading into Action",
    minutes: 4,
    summary: "Learn how to bring the wisdom of your cards into daily life with small, loving steps.",
    body: [
      "A reading becomes truly meaningful when you carry its message into your daily life. Guidance is a gift, and action is how we unwrap it.",
      "After each reading, choose one simple step. If you drew the Empress, it may be resting more. If you drew the Magician, it may be starting a project you have been putting off.",
      "Write your step down and keep it where you will see it, like on your mirror or in your journal. Small reminders keep your intention alive.",
      "Try the 21-day journey. Each day for 21 days, draw one card, read its affirmation and take one small action inspired by it. Habits and new ways of thinking often need time to grow.",
      "At the end of 21 days, look back at your notes. You may be surprised by the patterns, lessons and quiet changes you see.",
      "Be gentle with yourself along the way. Missing a day is not failure, it is simply a chance to begin again.",
    ],
    practice: "Choose one action from your most recent reading and do it before the end of today.",
  },
]
