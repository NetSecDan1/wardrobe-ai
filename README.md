# wardrobe-ai

> **Never think about what to wear again.**

![React Native](https://img.shields.io/badge/React%20Native-Expo-0EA5E9?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/backend-Supabase-3ECF8E?logo=supabase&logoColor=white)
![OpenAI](https://img.shields.io/badge/AI-Gemini%202.5%20Flash-4285F4?logo=google&logoColor=white)
![Status](https://img.shields.io/badge/status-in%20development-orange)

**Fitt** (working name) is a decision-reduction app, not a fashion catalog. It uses AI to identify and classify the clothes you already own, then tells you exactly what to wear based on the weather, your calendar, and your mood. The goal is to eliminate a small but persistent daily mental load, permanently.

---

## The Problem

The average person owns 300+ clothing items and wears roughly 20% of them 80% of the time. Every morning, the same low-stakes but friction-heavy question: "What do I wear today?" Multiply that by 365 days and it is thousands of micro-decisions per year, each pulling on the same cognitive budget you need for things that actually matter.

There is no app that solves this end-to-end. Style apps are for shopping. Wardrobe apps are glorified spreadsheets. This is neither.

---

## Core Features

- 📸 **Snap and classify** — photograph a clothing item, AI removes the background and classifies it (type, color, season, formality) in under 10 seconds
- 🌤️ **Daily outfit suggestions** — weather + calendar event + mood input generates 3 complete outfit options every morning
- 📏 **Fit tracking** — mark items as fits perfectly / tight / oversized; doubles as a passive weight journey tracker without the scale anxiety
- 🧳 **Packing assistant** — enter destination and trip dates, get an optimal packing list with no duplicate categories and no decision fatigue
- 🌹 **Date Night mode** — pick a vibe (casual, smart casual, formal), get a specific outfit recommendation from your actual wardrobe
- 📊 **Wear analytics** — "you've worn 20% of your wardrobe 80% of the time" visualized; surfaces forgotten items

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Mobile | React Native + Expo | Cross-platform iOS/Android |
| Backend | Supabase | Auth, Postgres DB, Storage, Edge Functions |
| AI vision | Gemini 2.5 Flash | Clothing classification and outfit logic |
| Background removal | Photoroom API | Clean product-style clothing photos |
| Weather | OpenWeatherMap API | Location-aware outfit suggestions |
| Payments | RevenueCat | Subscription management |
| Language | TypeScript (strict) | Type safety throughout |

---

## App Name

**Fitt** — working name. Clean, short, gym-brain adjacent but broad enough for a wardrobe context.

---

## Status

MVP in active development. Core flows (auth, add clothing, AI classification, daily suggestion) are being built first.

---

## Roadmap

### v1 — MVP
- [ ] Auth (Supabase magic link)
- [ ] Add clothing via camera or photo library
- [ ] AI classification + background removal pipeline
- [ ] Wardrobe grid view
- [ ] Daily outfit suggestion (weather + manual mood input)

### v2 — Core Loops
- [ ] Packing assistant
- [ ] Date Night mode
- [ ] Wear analytics dashboard
- [ ] Fit tracking per item

### v3 — Intelligence
- [ ] Calendar integration (suggest based on upcoming events)
- [ ] Outfit memory (track what you wore each day)
- [ ] Receipt import for automatic item addition

### Future
- [ ] Virtual try-on
- [ ] Couple wardrobe (shared closet, avoid matching awkwardly)
- [ ] Shopping prevention mode ("you already own 3 navy blazers")

---

## Contributing

Not open for contributions at this time. This is a solo build.

---

## License

All Rights Reserved. This repository documents a commercial product in development. The code and concept are not licensed for reuse.
