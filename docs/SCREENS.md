# Screen Specifications — MVP

All screens are MVP scope unless marked v2+.

---

## Onboarding

### Welcome
Tagline, 3-bullet value prop, "Get Started" CTA.
Sets the frame: this is a decision-reduction tool, not a style app.

### Auth (Magic Link)
Email input field, submit sends Supabase magic link.
No password. No OAuth complexity at MVP.

### Location Permission
Single prompt explaining why location is needed (weather for outfit suggestions).
Gracefully degrades to manual city entry if denied.

---

## Add Clothing

### Add Item — Camera / Library
Camera viewfinder with overlay guide showing how to frame the item.
Tap to capture; library picker also available. Passes photo to processing pipeline.

### Add Item — Processing
Loading state while Photoroom removes background and Gemini classifies.
Shows progress: "Removing background... Classifying...". Takes 5-10 seconds.

### Add Item — Review + Confirm
Displays background-removed photo alongside AI-generated classification fields.
User can tap any field to correct it before saving. "Looks good" saves to wardrobe.

---

## Wardrobe

### Wardrobe Grid
Grid of all active clothing items with processed (bg-removed) photos.
Filter bar at top: All / Tops / Bottoms / Outerwear / Shoes / Accessories.

### Item Detail
Full-screen item view: processed photo, all classification fields, wear count, last worn date, fit status selector.
Delete / archive actions accessible from here.

---

## Daily Suggestion

### Today Screen (Home)
Weather card at top (temp + condition). Mood selector (3 tap options). "Show me outfits" CTA.
This is the primary daily-use screen — designed to open fast and close fast.

### Outfit Options
Three swipeable outfit cards, each showing the assembled items as a vertical stack of processed photos.
"Wear this" logs the outfit. "Shuffle" generates 3 new options.

---

## Packing (v2)

### New Packing List
Destination input, date range picker, submit triggers AI generation.
Powered by weather forecast for the destination + wardrobe metadata.

### Packing List View
Grouped list of recommended items (tops, bottoms, shoes, etc.) with checkboxes.
Share button exports to text or Notes.

---

## Analytics (v2)

### Wardrobe Stats
Hero stat: "You've worn X% of your wardrobe in the last 90 days."
List of least-worn items with option to archive or move to donation pile.

---

## Settings

### Profile
Display name, city (weather fallback), notification time for daily suggestion.
Subscription status and manage plan link.

### Fit Tracking
Grid view filtered to show all items with unset fit status.
Quick-tap to mark each one. Doubles as a passive progress tracker.
