# GRE Vocabulary Flashcard App 📚

A mobile-first React app to study 300+ GRE words daily with progress tracking, quizzes, and review mode.

## Features
- 📅 **30 Daily Sets** of 10 words each (300+ words total)
- 📖 **Flashcard Mode** — tap to flip, mark as mastered or difficult
- 🎯 **Quiz Mode** — 4-option MCQ after completing each day
- 📌 **Review Mode** — revisit flagged (hard) or mastered words
- 🔥 **Streak Tracking** — daily streak counter
- 📊 **Stats Dashboard** — progress bars, quiz history, mastery %
- 💡 **Memory Tricks** — mnemonic for every word
- 💾 **Auto-save** — all progress saved to localStorage

## How to Deploy to Vercel

### Option 1: Vercel Dashboard (Easiest)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" → Import your GitHub repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Your app is live in ~60 seconds! 🚀

### Option 2: Vercel CLI
```bash
npm install -g vercel
cd gre-flashcards
npm install
vercel --prod
```

### Local Development
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Tech Stack
- React 18
- Vite
- Pure CSS-in-JS (no external UI library)
- localStorage for persistence
