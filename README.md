# 💪 Zizi's Workouts

Daily workout tracker: per-day workouts with reference videos, set/rep counter, streaks & trends, and a fully editable program. Same stack as weekly-planner (Vite + React + TypeScript + Supabase).

## Setup

1. **Supabase**: open the SQL Editor in the existing weekly-planner project and run `supabase_setup.sql` once.
2. **Zizi's account**: she signs up in the app with her own email (same Supabase project, her data is isolated by row-level security).
3. **Deploy**: push this repo to GitHub, then import it in Vercel (framework preset: Vite). No env vars needed.

## Local dev

```
npm install
npm run dev
```

## Features

- **Today** 🏋️ — today's workout with embedded reference videos, form cues, tap-to-complete set chips (tap a done set to undo, −/+ to adjust reps), progress bar, and streak counter. Arrows to log past days.
- **Program** 📋 — edit everything: day names, rest days, exercise names, descriptions, YouTube video links, sets and reps, order.
- **Trends** 📈 — current/longest streak, total workouts, workouts per week, and sets per week. Rest days never break the streak.
