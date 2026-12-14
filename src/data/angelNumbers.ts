export type AngelNumber = {
  number: string
  title: string
  meaning: string
  love: string
  money: string
  action: string
}

export const ANGEL_NUMBERS: AngelNumber[] = [
  {
    number: "000",
    title: "A Fresh Start With Heaven",
    meaning:
      "Zero is the circle of wholeness and new beginnings. Seeing 000 is a gentle reminder that you are connected to something greater, and that a clean slate is open to you.",
    love: "Let go of old patterns and allow love to begin again with a fresh heart.",
    money: "This is a good time to rethink your plans and start fresh with clear intentions.",
    action: "Take a quiet moment to set one new intention.",
  },
  {
    number: "111",
    title: "Manifestation Is Open",
    meaning:
      "111 is a sign that your thoughts are powerful right now. The angels invite you to focus on what you hope for rather than what you fear.",
    love: "Picture the kind of love you want to give and receive, and hold that picture kindly.",
    money: "Your focused ideas can become first steps, so write down what you want to build.",
    action: "Write down one hopeful thought and repeat it today.",
  },
  {
    number: "222",
    title: "Trust the Process",
    meaning:
      "222 speaks of balance, partnership and patience. Things are coming together in their own time, even if you cannot see it yet.",
    love: "Patience and teamwork will strengthen the bonds that matter most to you.",
    money: "Steady, cooperative steps serve you better right now than rushing.",
    action: "Be patient and trust that seeds are growing.",
  },
  {
    number: "333",
    title: "Heaven Is Near",
    meaning:
      "333 is a sign that loving guidance surrounds you. It invites you to use your voice, your creativity and your faith.",
    love: "Speak from the heart and let others see the real you.",
    money: "Your creative gifts may open new doors, so share them with confidence.",
    action: "Say a short prayer and ask for guidance.",
  },
  {
    number: "444",
    title: "You Are Protected",
    meaning:
      "444 is a message of support and steady foundations. The angels remind you that you are not alone and that your efforts are building something strong.",
    love: "Commitment and loyalty are building a safe home for your heart.",
    money: "Keep building slowly and wisely; solid foundations last.",
    action: "Breathe deeply and remember you are supported.",
  },
  {
    number: "555",
    title: "Change Is Coming",
    meaning:
      "555 signals a season of change and movement. Change can feel uncertain, but it often makes room for growth and new blessings.",
    love: "Be open to a new chapter in how you give and receive love.",
    money: "Stay flexible, because a new direction or opportunity may appear.",
    action: "Welcome one small change with an open mind.",
  },
  {
    number: "666",
    title: "Time to Rebalance",
    meaning:
      "666 is not a sign of evil or bad luck. It is a gentle nudge to rebalance your thoughts, bringing your focus back from worry and material concerns to faith and inner peace.",
    love: "Give your loved ones your presence, not only your worries.",
    money: "Release money fears and return to calm, practical choices.",
    action: "Pause and bring your heart back into balance.",
  },
  {
    number: "777",
    title: "You Are on the Right Path",
    meaning:
      "777 is a sign of spiritual alignment and inner wisdom. Your faith and your choices are moving in harmony, and blessings can flow from that.",
    love: "Trust the connections that feel peaceful and true.",
    money: "Keep following the wise choices you are already making.",
    action: "Give thanks for how far you have come.",
  },
  {
    number: "888",
    title: "Abundance in Motion",
    meaning:
      "888 is the number of flow, balance and abundance in all its forms. It reminds you that what you give with love tends to return in many ways.",
    love: "Love grows when it flows freely in both directions.",
    money: "Stay open to receiving, and keep caring wisely for what you have.",
    action: "Share a small kindness and stay open to receive.",
  },
  {
    number: "999",
    title: "A Chapter Is Completing",
    meaning:
      "999 marks the close of a cycle. Something is coming to a natural end so that a new and better season can begin.",
    love: "Release what is finished with gratitude and make room for what is next.",
    money: "Finish old tasks and tie up loose ends before starting something new.",
    action: "Let go of one thing that is complete.",
  },
  {
    number: "1010",
    title: "Step Into Your Purpose",
    meaning:
      "1010 encourages you to keep moving forward with faith. Your spiritual growth and your daily life are working together.",
    love: "Bring your true self into your relationships without hiding.",
    money: "Take a confident step toward work that feels meaningful.",
    action: "Take one brave step toward your purpose.",
  },
  {
    number: "1111",
    title: "A Window of Blessing",
    meaning:
      "1111 is one of the most loved angel numbers. It is like a doorway opening, inviting you to notice your thoughts and make a hopeful wish.",
    love: "Hold a loving wish in your heart and let it guide your actions.",
    money: "Set a clear intention for your finances and follow it with wise steps.",
    action: "Make a heartfelt wish and say thank you.",
  },
  {
    number: "1212",
    title: "Stay Positive and Keep Going",
    meaning:
      "1212 asks you to keep your thoughts hopeful as you grow. You are stepping out of your comfort zone, and the angels are walking beside you.",
    love: "A hopeful heart invites more warmth into your relationships.",
    money: "Trust your growth and keep learning, even in small ways.",
    action: "Choose one hopeful thought and hold on to it.",
  },
  {
    number: "1221",
    title: "Your Faith Is Rewarded",
    meaning:
      "1221 reminds you that your faith and your positive outlook matter. It invites you to trust yourself and keep your heart open.",
    love: "Believe that you are worthy of a kind and caring love.",
    money: "Trust your judgment and keep your plans grounded in hope.",
    action: "Remind yourself that you are worthy.",
  },
  {
    number: "1234",
    title: "One Step at a Time",
    meaning:
      "1234 is a sign of steady progress. Life is moving forward in order, and each small step is leading you somewhere good.",
    love: "Let relationships grow naturally, one honest step at a time.",
    money: "Simple, steady steps add up over time.",
    action: "Do the next small step on your list.",
  },
  {
    number: "2222",
    title: "Peace Is Growing",
    meaning:
      "2222 is a strong message of harmony and trust. What you have planted with love is taking root, even if you cannot see it yet.",
    love: "Peace and understanding are growing in your closest bonds.",
    money: "Keep your trust steady; patient effort often bears fruit.",
    action: "Rest in trust and let things unfold.",
  },
]

export function lookupAngelNumber(input: string): AngelNumber | null {
  const cleaned = input.trim()
  return ANGEL_NUMBERS.find((n) => n.number === cleaned) ?? null
}
