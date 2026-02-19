# ✈️ WanderAI — AI Travel Itinerary Planner

Generate hyper-local, day-by-day travel itineraries for **any city in the world** using AI.

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
Copy the example env file:
```bash
cp .env.local.example .env.local
```
Open `.env.local` and replace `your-anthropic-api-key-here` with your real key from [console.anthropic.com](https://console.anthropic.com)

### 3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
AI-TRAVEL/
├── app/
│   ├── page.jsx              ← Main UI
│   ├── layout.js             ← Root layout
│   └── api/
│       └── generate/
│           └── route.js      ← Secure API route
├── .env.local                ← Your secret API key (never push this!)
├── .env.local.example        ← Template for the key
├── .gitignore
├── next.config.js
└── package.json
```

---

## 🌍 Features

- 🤖 **AI-powered** — Real itineraries for any city using Claude AI
- 🗺️ **Google Maps** — Click any activity to view it on Google Maps
- 📍 **Day Map View** — See all stops for a day on one map
- 🎨 **Beautiful UI** — Glassmorphism, smooth animations, fully responsive
- 🔒 **Secure** — API key never exposed to the browser

---

## 🚢 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import your repo
3. Add `ANTHROPIC_API_KEY` in Environment Variables
4. Click Deploy ✅

---

## 🔑 Get an Anthropic API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up / Log in
3. Click **API Keys** → **Create Key**
4. Paste it into your `.env.local` file
