# Ancient Tarot of the Angels — Members App (MVP)

Delivery app for the **Ancient Tarot of the Angels** offer. Mobile-first PWA (React + Vite + TypeScript), no backend: data is stored on the user's device (localStorage).

## What's inside (maps 1:1 to the offer)

Five tabs: **Home · Reading · Guide · Heal · Profile**.

| Offer item | In the app |
|---|---|
| Complete Angel Tarot Reading | `Reading` — recap of the 4 opening cards + 6-card personalized spread + personal prayer. Deterministic per name/email/birth date. Tap any card for its full meaning. |
| Personal guidance | `Guide` — 4 spreads (One Card, Yes or No, Past·Present·Future, Angel Cross), question by area, expandable guidance journal. Daily card + affirmation and streak on Home. |
| Sacred angelic sounds | `Heal → Sounds` — 8 frequencies (396–963 Hz) synthesized with Web Audio, animated breathing guide, session timer, volume. |
| Guide's healing prayers | `Heal → Prayers` — 24 prayers in 6 categories, favorites, share. |
| Special surprise bonus | `Surprise` — Guardian Angel by birth month + 21-Day Harvest Journey (today's step also on Home). |
| Extras | `Card Library` (22 Major Arcana: reversed, angel, yes/no, affirmation, reflection), `Angel Academy` (8 lessons), `Angel Numbers` (16 sequences). |
| Profile | Stats, 8 achievements, **subscription card** (opens Link/Stripe, cancel flow with retention step), support email + FAQ, install instructions, reset progress, sign out. Same model as the Fórmula del Amor Verdadero app. |

## Configuration (Vercel → Settings → Environment Variables)

| Variable | Example | Default |
|---|---|---|
| `VITE_GUIDE_NAME` | `Celestino` | `Celestino` |
| `VITE_GUIDE_CONTACT_URL` | `https://wa.me/15551234567` or `mailto:guide@domain.com` | hidden |
| `VITE_SUPPORT_EMAIL` | `support@domain.com` | `support@ancienttarotangels.com` (**fictitious example — replace**) |
| `VITE_SUBSCRIPTIONS_URL` | page where buyers see/cancel subscriptions | `https://app.link.com` (Link, Stripe's buyer account) |
| `VITE_PLAN_NAME` | `Ancient Tarot of the Angels` | app name |
| `VITE_PLAN_PRICE` | `$37/month` | hidden |

## Run locally

```bash
npm install
npm run dev
```

## Next steps (post-MVP)

- Real access control: checkout webhook (Hotmart / ClickBank / Digistore / Stripe) → Supabase Auth magic link, so only buyers get in.
- Sync progress to a database; tier-based content (the 3 "seed" levels).
- Push notifications for the daily card; real audio recordings; illustrated card art.
