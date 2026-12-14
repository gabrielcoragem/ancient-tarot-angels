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
  {
    id: 'job-interview',
    title: 'Prayer Before a Job Interview',
    category: 'Abundance',
    when: 'Before an interview or an important meeting',
    text: `Dear angels, walk with me into this room.
Calm my nerves and steady my voice.
Help me remember the gifts and experience I bring,
and let me speak with honesty and warmth.
If this door is meant for me, help me walk through it with grace.
If it is not, give me peace and lead me to the right one.
Amen.`,
  },
  {
    id: 'debts',
    title: 'Prayer for Relief from Debt',
    category: 'Abundance',
    when: 'When bills and debts feel heavy',
    text: `Heavenly guardians, I bring you this weight I carry.
Free me from shame and fill me with courage.
Give me wisdom to make a clear and honest plan,
patience to follow it one step at a time,
and open my eyes to help and resources around me.
Let every small payment be an act of faith.
I trust that I am not walking this road alone.
Amen.`,
  },
  {
    id: 'child-far-away',
    title: 'Prayer for a Child Far Away',
    category: 'Love',
    when: 'When you miss a child or grandchild who lives far from you',
    text: `Guardian angels, go where my arms cannot reach.
Watch over my child today and keep them safe.
Wrap them in love when they feel alone,
guide their choices with wisdom,
and remind them they are always held in my heart.
Let the distance between us be filled with your light.
Amen.`,
  },
  {
    id: 'broken-heart',
    title: 'Prayer for a Broken Heart',
    category: 'Love',
    when: 'After a breakup, a betrayal or a painful loss of love',
    text: `Archangel Chamuel, angel of love,
my heart is hurting and I do not know how to mend it.
Hold the pieces gently while I heal.
Help me let tears fall without shame,
and remind me that I am still worthy of love.
In time, open my heart again to kindness and joy.
Amen.`,
  },
  {
    id: 'self-worth',
    title: 'Prayer for Self-Worth',
    category: 'Love',
    when: 'When you feel unseen or not good enough',
    text: `Loving angels, help me see myself as Heaven sees me.
Quiet the voice that says I am not enough.
Remind me that I was made with care and purpose,
that my kindness matters and my story has value.
Teach me to speak to myself with gentleness,
and to stand tall in the light I carry.
Amen.`,
  },
  {
    id: 'sick-loved-one',
    title: 'Prayer for a Sick Loved One',
    category: 'Healing',
    when: 'When someone you love is unwell',
    text: `Archangel Raphael, angel of healing,
I lift up someone I love who is not well.
Surround them with comfort, rest and peace.
Guide the hands and minds of everyone caring for them,
and give our family strength and patience.
Let them feel how deeply they are loved.
I place them in your gentle care.
Amen.`,
  },
  {
    id: 'before-surgery',
    title: 'Prayer Before Surgery',
    category: 'Healing',
    when: 'Before a medical procedure, for yourself or someone you love',
    text: `Dear angels, stay close to me in this moment.
Calm my fears and slow my breathing.
Watch over the doctors, nurses and everyone in the room,
and grant them clear minds and steady hands.
Wrap me in peace as I rest,
and be beside me when I wake.
I place this day in loving hands.
Amen.`,
  },
  {
    id: 'grief',
    title: 'Prayer in Times of Grief',
    category: 'Healing',
    when: 'When you are missing someone who has passed',
    text: `Angels of comfort, my heart is full of missing.
Hold me in the hours when the sorrow is deep.
Thank you for the love we shared,
for every memory that still warms my heart.
Help me carry their love forward in how I live,
and let me feel their peace surrounding me.
Love does not end; it only changes form.
Amen.`,
  },
  {
    id: 'blessing-home',
    title: 'Blessing for the Home',
    category: 'Protection',
    when: 'When moving in, or any time your home needs peace',
    text: `Archangel Michael and guardian angels,
bless every room of this home.
Guard its doors and its windows,
and let only love, peace and kindness live here.
May every person who enters feel welcome and safe.
Fill these walls with laughter, rest and light.
Amen.`,
  },
  {
    id: 'safe-travels',
    title: 'Prayer for Safe Travels',
    category: 'Protection',
    when: 'Before a trip, by road or by air',
    text: `Guardian angels, travel with me on this journey.
Go before me on every road and through every sky.
Keep me alert, calm and patient,
and protect everyone traveling beside me.
Watch over my home and my loved ones while I am away,
and bring me safely back again.
Amen.`,
  },
  {
    id: 'night-protection',
    title: 'Prayer of Protection for the Night',
    category: 'Protection',
    when: 'Before you turn off the lights',
    text: `Angels of the night, stand watch around me.
Guard my home and everyone I love while we sleep.
Keep away fear, worry and troubling dreams.
Cover me with your wings of light,
and let me rest knowing I am safe.
Amen.`,
  },
  {
    id: 'forgiveness',
    title: 'Prayer for Forgiveness',
    category: 'Peace',
    when: 'When you are ready to release a hurt or a regret',
    text: `Archangel Zadkiel, angel of mercy,
help me lay down the anger I have carried.
I do not have to excuse what hurt me,
but I choose to set my own heart free.
Help me forgive myself for my mistakes, too,
and to learn from them with kindness.
Fill the empty space with peace.
Amen.`,
  },
  {
    id: 'morning-gratitude',
    title: 'Morning Prayer of Thanks',
    category: 'Gratitude',
    when: 'As soon as you wake up',
    text: `Thank you, angels, for this new morning.
Thank you for breath in my body and light through the window.
I welcome this day as a gift.
Help me notice the blessings hidden in small moments,
and let me be a blessing to someone else today.
I begin this day with a grateful heart.
Amen.`,
  },
  {
    id: 'new-beginning',
    title: 'Prayer for a New Beginning',
    category: 'Gratitude',
    when: 'At the start of a new chapter, season or year',
    text: `Archangel Gabriel, angel of new beginnings,
thank you for everything that brought me here.
I honor the lessons of the past and release what is finished.
Give me courage to step into this new chapter
with faith, hope and an open heart.
I trust that good things are unfolding.
Amen.`,
  },
]
