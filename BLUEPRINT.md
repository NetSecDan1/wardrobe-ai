# Fitt — Product Blueprint

## The Core Problem

People own 300+ clothing items and wear 20% of them 80% of the time. The daily "what do I wear" decision is low-stakes but cognitively expensive — it repeats 365 times a year and draws from the same finite decision budget as work, relationships, and everything that actually matters. No existing app eliminates this. Style apps are shopping tools. Wardrobe apps are spreadsheets. Fitt is a decision engine.

---

## The 3 Add Methods

Every wardrobe starts empty. The onboarding funnel offers three ways to populate it, ordered by effort:

1. **Snap it** — take a photo of the item; AI classifies it in the background while the user moves to the next item. This is the primary flow.
2. **Receipt import** (v3) — forward an order confirmation email; parse item names and look up product images automatically.
3. **Bulk import** — connect to Amazon order history or paste a product URL to pull metadata directly.

The goal is to make adding 50 items feel like 5 minutes, not 5 hours.

---

## The Killer Feature: What Should I Wear Today?

The daily suggestion screen is the only screen that needs to open every morning. It works as follows:

1. Pull today's weather from OpenWeatherMap using the user's location
2. Check calendar for any flagged events (work meeting, date, gym, travel)
3. Ask the user for a mood/energy input (1-tap: low effort / normal / putting in effort)
4. Pass all context + the user's wardrobe metadata to Gemini 2.5 Flash
5. Return 3 complete outfit options as ranked cards — each one assembled from items the user actually owns

No scrolling a grid. No decisions. Just three options, pick one, or shuffle.

---

## AI Pipeline

Each clothing item goes through a two-step pipeline on upload:

**Step 1 — Background Removal (Photoroom API)**
Raw photo in, clean product-style image out. Removes floors, mirrors, bedrooms. Consistent visual language across the wardrobe grid.

**Step 2 — Classification (Gemini 2.5 Flash)**
Prompt: describe this clothing item's type, primary color, secondary color, season suitability, formality level (1-5), and suggested occasions. Returns structured JSON stored in Supabase.

Cost per item: ~$0.02 (Photoroom $0.01 + Gemini ~$0.01). One-time cost at upload. No recurring AI spend per item after classification.

---

## Unit Economics Summary

| Metric | Estimate |
|--------|----------|
| Cost to process one item | ~$0.02 |
| Avg items per user at onboarding | 50 |
| Onboarding AI cost per user | ~$1.00 |
| Ongoing daily suggestion cost | ~$0.003/day |
| Monthly AI cost per active user | ~$0.10 |
| Target subscription price | $4.99/mo |
| Gross margin at scale | ~94% |

The economics are unusually clean for an AI app. Classification is a one-time sunk cost per item. Daily suggestions are cheap inference. Margin improves with wardrobe size because the model works from stored metadata, not raw images.

---

## Build Order (One-Shot MVP)

Build in strict sequence. Do not skip ahead.

1. **Auth** — Supabase magic link, basic profile (name, location for weather)
2. **Add clothing** — camera + photo library picker, Photoroom API call, Gemini classification, write to `clothing_items` table
3. **Wardrobe grid** — display classified items with background-removed photos, filter by category
4. **Daily suggestion** — weather API + mood input + Gemini prompt + render 3 outfit cards
5. **Wear logging** — tap an outfit to mark as worn; write to `wear_log`
6. **Fit tracking** — per-item fit status (fits / tight / oversized) stored in `clothing_items`
7. **Paywall** — free tier: 20 items + 7 suggestions. RevenueCat subscription unlocks unlimited.

Everything else is v2+.
