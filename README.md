# Ancient Tarot of the Angels — Members App (MVP)

Delivery app for the **Ancient Tarot of the Angels** offer. Mobile-first PWA (React + Vite + TypeScript), no backend: data is stored on the user's device (localStorage).

## What's inside (maps 1:1 to the offer)

| Offer item | In the app |
|---|---|
| Complete Angel Tarot Reading | `Reading` — recap of the 4 opening cards (Wheel, Magician, sideways Tower, Hermit) + 6-card personalized spread (Tower meaning, abundance + favored window, relationship, what to release, incoming blessing, next chapter) + personal prayer. Deterministic per name/email/birth date. |
| Personal guidance / direct connection | `Guide` — ask a question by area, draw a card, guidance journal. Optional "Message your guide" button (`VITE_GUIDE_CONTACT_URL`). Daily card on Home. |
| Sacred angelic sounds | `Sounds` — 8 frequencies (396–963 Hz) synthesized with Web Audio (binaural shimmer + pad), session timer, volume. |
| Guide's healing prayers | `Prayers` — 10 prayers across 6 categories, favorites, share. |
| Special surprise bonus | `Surprise` — Guardian Angel by birth month + 21-Day Harvest Journey checklist. |

## Configuration (Vercel → Settings → Environment Variables)

| Variable | Example | Default |
|---|---|---|
| `VITE_GUIDE_NAME` | `Celestino` | `Celestino` |
| `VITE_GUIDE_CONTACT_URL` | `https://wa.me/15551234567` or `mailto:guide@domain.com` | hidden |
| `VITE_SUPPORT_EMAIL` | `support@domain.com` | hidden |

## Run locally

```bash
npm install
npm run dev
```

## Next steps (post-MVP)

- Real access control: checkout webhook (Hotmart / ClickBank / Digistore / Stripe) → Supabase Auth magic link, so only buyers get in.
- Sync progress to a database; tier-based content (the 3 "seed" levels).
- Push notifications for the daily card; real audio recordings; illustrated card art.
