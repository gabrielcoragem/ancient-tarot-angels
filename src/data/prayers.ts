export type Prayer = {
  id: string
  title: string
  category: 'Abundance' | 'Love' | 'Healing' | 'Protection' | 'Peace' | 'Gratitude'
  when: string
  text: string
}

export const PRAYERS: Prayer[] = [
  {
    id: 'open-doors',
    title: 'Prayer for Open Doors',
    category: 'Abundance',
    when: 'In the morning, before starting your day',
    text: `Dear angels of provision,
I open my hands and my heart to receive.
Guide my steps toward the opportunities meant for me,
and give me the courage to walk through the doors you open.
Let me care for what I already have with gratitude,
and let my work bear good fruit for me and for those I love.
I trust that I am provided for, today and always.
Amen.`,
  },
  {
    id: 'financial-peace',
    title: 'Prayer for Financial Peace',
    category: 'Abundance',
    when: 'When money worries keep you awake',
    text: `Heavenly guardians,
I hand you the fear I carry about tomorrow.
Calm my mind so I can see clearly.
Give me wisdom in every decision,
patience in every season,
and peace in the knowledge that I am not alone.
Replace my scarcity with trust, one breath at a time.
Amen.`,
  },
  {
    id: 'loving-heart',
    title: 'Prayer for a Loving Heart',
    category: 'Love',
    when: 'When you long for connection',
    text: `Angels of love,
heal the places in my heart that were hurt.
Help me to love myself as I love others,
and to recognize the people who truly see me.
Bring into my life relationships that are kind, honest and safe,
and give me the strength to release what is not.
Amen.`,
  },
  {
    id: 'family',
    title: 'Prayer for My Family',
    category: 'Love',
    when: 'For the people closest to you',
    text: `Guardian angels of my home,
watch over each person I love.
Where there is conflict, bring understanding.
Where there is distance, bring tenderness.
Where there is pain, bring comfort.
Let our home be a place of peace.
Amen.`,
  },
  {
    id: 'healing-body',
    title: 'Prayer for Healing',
    category: 'Healing',
    when: 'In moments of tiredness or illness',
    text: `Archangel Raphael, angel of healing,
place your gentle hands over my body and my mind.
Restore what is weary, calm what is anxious,
and renew my strength from within.
Guide the hands of everyone who cares for me.
I rest in your light.
Amen.`,
  },
  {
    id: 'heavy-heart',
    title: 'Prayer for a Heavy Heart',
    category: 'Healing',
    when: 'When sadness or grief feels too much',
    text: `Angels of comfort,
I am tired in a way that sleep does not fix.
Sit with me in this moment.
Remind me that I have survived every hard day so far,
and that I am allowed to rest.
Wrap me in your wings until the heaviness lifts.
Amen.`,
  },
  {
    id: 'protection',
    title: 'Prayer of Protection',
    category: 'Protection',
    when: 'Before leaving home or traveling',
    text: `Archangel Michael, protector and guardian,
surround me with your shield of light.
Keep me safe from harm, from deceit and from fear.
Guard my home, my loved ones and my path.
Wherever I go today, let your light go before me.
Amen.`,
  },
  {
    id: 'calm-mind',
    title: 'Prayer for a Calm Mind',
    category: 'Peace',
    when: 'When anxious thoughts won’t stop',
    text: `Angels of peace,
slow the racing of my thoughts.
With each breath in, I receive calm.
With each breath out, I release worry.
I do not have to solve everything tonight.
I am safe, I am held, I am at peace.
Amen.`,
  },
  {
    id: 'restful-sleep',
    title: 'Prayer for Restful Sleep',
    category: 'Peace',
    when: 'At bedtime',
    text: `Guardian angel, stay by my side tonight.
I lay down the burdens of this day.
Watch over my sleep and fill my dreams with light.
Let me wake renewed, with a grateful heart
and the strength for whatever tomorrow brings.
Amen.`,
  },
  {
    id: 'gratitude',
    title: 'Prayer of Gratitude',
    category: 'Gratitude',
    when: 'At the end of the day',
    text: `Thank you, angels, for this day.
For the small joys I noticed and the ones I missed.
For the people who were kind to me,
and for the strength that carried me through.
Gratitude opens the door to more blessings —
I keep that door open tonight.
Amen.`,
  },
]
