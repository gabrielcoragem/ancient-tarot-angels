# Handoff: Ancient Tarot of the Angels (MVP)

## Status
- The app is **done and tested locally**: `npm install && npm run build` works, and a Playwright run through every screen showed no console errors.
- Stack: React 19 + Vite 8 + TypeScript, plus PWA manifest. There is no backend and data is stored in localStorage.
- The code is committed in a local git repo on the `main` branch.

## Pending
1. **GitHub:** the repo has not been created yet. The previous session's token could not create repos (403).
   Create an empty repo (e.g. `gabrielcoragem/ancient-tarot-angels`) and run:
   `git remote add origin https://github.com/<owner>/ancient-tarot-angels.git && git push -u origin main`
2. **Vercel:** the project `ancient-tarot-angels` already exists in the **Kofre-App** team
   (team_bIZSZZ1DoG3Mf3U2uTPz5WOH, prj_MlksALudd6kDWnulrUbyrQEU6yQB).
   The 1st deploy failed because `tsconfig.node.json` was missing from the upload. The file is in the repo now, so redeploying will fix it.
   Best path: connect the GitHub repo to the project (Settings → Git), or use `create_git_project`.
   Build settings: framework vite, build `vite build`, output `dist`.
   The user mentioned "vercel macaapp". That team/project does not exist in the account. Confirm with the user.
3. Optional env vars: `VITE_GUIDE_NAME`, `VITE_GUIDE_CONTACT_URL` (WhatsApp/mailto), `VITE_SUPPORT_EMAIL`.

## Next steps (post-MVP)
- Real access control: checkout webhook → Supabase Auth (magic link).
- Sync progress to a database, plus content by tier ($47 / $59 / top).
- Illustrated card art, recorded audio, daily-card push.

See README.md for the full app map.
