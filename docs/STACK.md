# Tech Stack Decisions

Firm choices only. No "considering X vs Y" — these are decided.

| Layer | Choice | Reason | Approx Cost |
|-------|--------|--------|-------------|
| **Mobile framework** | React Native + Expo | Single codebase for iOS + Android; Expo Router simplifies navigation; large ecosystem | Free |
| **Language** | TypeScript (strict) | Catch classification shape mismatches at compile time; Supabase types auto-generate cleanly | Free |
| **Backend / Auth** | Supabase | Postgres + Auth + Storage + Edge Functions in one platform; free tier covers MVP scale; RLS handles multi-tenant isolation out of the box | Free tier then ~$25/mo |
| **Background removal** | Photoroom API | Best quality bg removal for clothing specifically; tried Remove.bg and Clipdrop — Photoroom wins on fashion items | ~$0.01/call |
| **AI classification** | Gemini 2.5 Flash | Best price-to-quality ratio for structured vision output; faster than GPT-4o Vision at this use case; JSON mode reliable | ~$0.01/classification |
| **Daily suggestion AI** | Gemini 2.5 Flash | Same model, reuse API key; outfit suggestions are low-latency prompts (~500 tokens) | ~$0.003/day/user |
| **Weather** | OpenWeatherMap API | Free tier handles MVP scale; clean REST API; current + 5-day forecast available | Free tier |
| **Subscriptions** | RevenueCat | Handles App Store + Play Store receipts, webhook events, and entitlement logic; saves weeks of native billing code | Free up to $2.5k MRR |
| **Image storage** | Supabase Storage | Co-located with DB; RLS policies work natively; no separate CDN to manage at MVP scale | Included in Supabase |
| **State management** | Zustand | Lightweight; no boilerplate; plays well with React Query for server state | Free |
| **Server state / caching** | TanStack Query (React Query) | Handles wardrobe fetching, pagination, and stale-while-revalidate without custom cache logic | Free |
| **Navigation** | Expo Router (file-based) | Native stack navigation with deep link support; file-based routing reduces config | Free |
| **Notifications** | Expo Push Notifications | Daily outfit suggestion push; built into Expo, no separate service needed at MVP | Free |
