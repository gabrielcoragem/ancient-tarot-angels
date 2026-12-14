export type CardExtra = {
  reversed: string
  angel: string
  affirmation: string
  yesNo: 'Yes' | 'No' | 'Not yet'
  yesNoText: string
  reflection: string
}

export const CARD_EXTRAS: Record<number, CardExtra> = {
  0: {
    reversed:
      "Fear of the unknown may be holding you at the edge of something new. Take one small, careful step and let your confidence catch up.",
    angel: "Gabriel",
    affirmation: "I welcome new beginnings with an open heart.",
    yesNo: "Yes",
    yesNoText: "The path is open, and the angels encourage you to take the first step with faith.",
    reflection: "What new beginning is quietly calling to me right now?",
  },
  1: {
    reversed:
      "Your gifts may feel scattered, or doubt may be quieting your voice. Gather your focus on one clear intention and your power will return.",
    angel: "Metatron",
    affirmation: "I have everything I need to create something good today.",
    yesNo: "Yes",
    yesNoText: "Your intention and your effort are working together, so the answer leans toward yes.",
    reflection: "Which of my gifts have I been forgetting to use?",
  },
  2: {
    reversed:
      "You may be ignoring a soft inner nudge because the world feels loud. Make space for silence and your inner knowing will speak again.",
    angel: "Haniel",
    affirmation: "I trust the quiet wisdom that lives within me.",
    yesNo: "Not yet",
    yesNoText: "More is still being revealed, so wait and listen before you decide.",
    reflection: "What does my intuition already know that I have not admitted yet?",
  },
  3: {
    reversed:
      "You may be giving so much that your own cup is running dry. Care for yourself with the same tenderness you offer others.",
    angel: "Ariel",
    affirmation: "I am worthy of care, beauty and abundance.",
    yesNo: "Yes",
    yesNoText: "This is a season of growth, and what you nurture can bloom.",
    reflection: "How can I nourish myself this week the way I nourish others?",
  },
  4: {
    reversed:
      "Control may be replacing true strength, or life may feel without structure. Build gentle boundaries and simple routines that support you.",
    angel: "Michael",
    affirmation: "I create steady foundations with calm and loving strength.",
    yesNo: "Yes",
    yesNoText: "With a clear plan and steady effort, the answer leans toward yes.",
    reflection: "Where in my life do I need a kinder kind of order?",
  },
  5: {
    reversed:
      "Old rules or other people's expectations may no longer fit your soul. Honor your faith while giving yourself permission to grow.",
    angel: "Uriel",
    affirmation: "I honor the wisdom of my faith and my own heart.",
    yesNo: "Not yet",
    yesNoText: "Seek wise counsel or more understanding before you move forward.",
    reflection: "Which beliefs still guide me well, and which are ready to change?",
  },
  6: {
    reversed:
      "Your heart and your choices may feel out of harmony. Return to your values, and let love be guided by honesty and respect.",
    angel: "Chamuel",
    affirmation: "I choose love that is honest, kind and true.",
    yesNo: "Yes",
    yesNoText: "If the choice is made from love and your true values, the answer is yes.",
    reflection: "What choice would my most loving self make right now?",
  },
  7: {
    reversed:
      "You may be pulled in two directions or pushing too hard. Pause, choose one direction, and move forward with calm focus.",
    angel: "Michael",
    affirmation: "I move forward with focus, faith and quiet determination.",
    yesNo: "Yes",
    yesNoText: "Your determination is strong, and the way ahead is opening.",
    reflection: "What one direction deserves my full energy this week?",
  },
  8: {
    reversed:
      "Self-doubt may be hiding your true inner strength. Be patient and gentle with yourself; courage often whispers before it roars.",
    angel: "Raphael",
    affirmation: "My gentle heart is stronger than any fear.",
    yesNo: "Yes",
    yesNoText: "You have the inner strength to see this through with patience.",
    reflection: "When have I been stronger than I thought I could be?",
  },
  9: {
    reversed:
      "Time alone may have turned into loneliness, or you may be avoiding needed rest. Find a healthy balance between solitude and connection.",
    angel: "Uriel",
    affirmation: "In stillness, I find the light that guides me.",
    yesNo: "Not yet",
    yesNoText: "Take time to reflect first, and the answer will become clear.",
    reflection: "What would I hear if I gave myself one hour of true quiet?",
  },
  10: {
    reversed:
      "Life may feel stuck or out of your hands for now. Remember that every season turns, and focus on what you can gently change.",
    angel: "Barachiel",
    affirmation: "I trust that life is turning in my favor.",
    yesNo: "Yes",
    yesNoText: "A turn of fortune is near, so stay open to unexpected blessings.",
    reflection: "What cycle in my life is ready to turn?",
  },
  11: {
    reversed:
      "Something may feel unfair, or you may be judging yourself too harshly. Seek truth with fairness, and let grace balance the scales.",
    angel: "Raguel",
    affirmation: "I act with honesty, and I trust in what is fair.",
    yesNo: "Yes",
    yesNoText: "If you act with honesty and fairness, the outcome will reflect it.",
    reflection: "Where do I need to be more fair, with others or with myself?",
  },
  12: {
    reversed:
      "You may be waiting without purpose, or resisting a needed pause. Surrender what you cannot control and look at things from a new angle.",
    angel: "Zadkiel",
    affirmation: "I release what I cannot control and trust divine timing.",
    yesNo: "Not yet",
    yesNoText: "This is a time to pause and see things differently before acting.",
    reflection: "What might I see if I looked at this situation from a new angle?",
  },
  13: {
    reversed:
      "You may be holding on to something that is ready to end. Letting go with love makes room for the new life waiting for you.",
    angel: "Gabriel",
    affirmation: "I release the old with love and welcome what is new.",
    yesNo: "No",
    yesNoText: "This chapter is closing, and something better can begin once you let it go.",
    reflection: "What am I holding on to that is ready to be released?",
  },
  14: {
    reversed:
      "Life may feel out of balance, with too much of one thing and too little of another. Slow down and blend your days with patience and moderation.",
    angel: "Raphael",
    affirmation: "I find peace in balance, patience and gentle steps.",
    yesNo: "Yes",
    yesNoText: "Yes, if you move with patience and keep things in balance.",
    reflection: "Where in my life do I need more balance?",
  },
  15: {
    reversed:
      "You may be ready to break free from a habit or fear that has held you. Every honest step toward freedom matters, so be proud of each one.",
    angel: "Michael",
    affirmation: "I am free to choose what is good for my soul.",
    yesNo: "No",
    yesNoText: "This path may tie you to something unhealthy, so choose freedom instead.",
    reflection: "What habit or fear would I love to be free from?",
  },
  16: {
    reversed:
      "You may be resisting a change that is already happening. Let what is shaky fall away gently so you can build on stronger ground.",
    angel: "Michael",
    affirmation: "I am safe, even as old structures change around me.",
    yesNo: "No",
    yesNoText: "Things are shifting, so wait until the ground feels steady again.",
    reflection: "What truth has recently been revealed to me, and how can I grow from it?",
  },
  17: {
    reversed:
      "Hope may feel faint, or you may doubt that good things are coming. Light a small candle of faith; the stars are still shining above you.",
    angel: "Jophiel",
    affirmation: "I am guided by hope, and healing light surrounds me.",
    yesNo: "Yes",
    yesNoText: "Hope is on your side, and the angels are guiding you forward.",
    reflection: "What gives me hope today, even in a small way?",
  },
  18: {
    reversed:
      "Confusion or worry may be fading as the truth slowly comes to light. Trust what becomes clear, and be gentle with your fears.",
    angel: "Haniel",
    affirmation: "I walk through uncertainty with faith and trust.",
    yesNo: "Not yet",
    yesNoText: "Things are not fully clear yet, so wait for more light before deciding.",
    reflection: "What fear is clouding my view, and what do I know to be true?",
  },
  19: {
    reversed:
      "Your joy may feel dimmed by worry or tiredness. Step outside, rest, and let small moments of happiness warm your heart again.",
    angel: "Uriel",
    affirmation: "I let joy and warmth shine through me today.",
    yesNo: "Yes",
    yesNoText: "The Sun brings a bright and hopeful yes.",
    reflection: "What brings me simple joy, and how can I invite more of it?",
  },
  20: {
    reversed:
      "You may be judging yourself harshly or ignoring a soul-calling. Forgive yourself, listen to the call, and rise into your next chapter.",
    angel: "Gabriel",
    affirmation: "I answer my calling and rise renewed.",
    yesNo: "Yes",
    yesNoText: "A time of renewal is here, and you are ready to answer the call.",
    reflection: "What is my soul calling me to rise toward?",
  },
  21: {
    reversed:
      "Something may feel unfinished, or you may hesitate to close a chapter. Take the last small step and celebrate how far you have come.",
    angel: "Metatron",
    affirmation: "I celebrate my journey and welcome its fulfillment.",
    yesNo: "Yes",
    yesNoText: "Completion and fulfillment are near, so the answer is yes.",
    reflection: "What have I completed that I have not yet celebrated?",
  },
}

export const extraFor = (id: number): CardExtra => CARD_EXTRAS[id]
