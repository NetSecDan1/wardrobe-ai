# Database Schema Reference

Supabase (Postgres). All tables have `id uuid primary key default gen_random_uuid()`, `created_at timestamptz`, and `user_id uuid references auth.users`.

---

## clothing_items

The core table. One row per garment.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `user_id` | uuid | Owner |
| `photo_url` | text | Original photo (Supabase Storage) |
| `processed_url` | text | Background-removed image (Supabase Storage) |
| `item_type` | text | e.g. "t-shirt", "chinos", "sneakers" |
| `category` | text | top / bottom / outerwear / shoes / accessory |
| `primary_color` | text | Dominant color (human-readable) |
| `secondary_color` | text | Optional secondary color |
| `formality` | int2 | 1 (gym) to 5 (black tie) |
| `season` | text[] | ["spring","summer","fall","winter"] |
| `occasions` | text[] | ["work","casual","date","travel","gym"] |
| `fit_status` | text | fits / tight / oversized / null (unset) |
| `brand` | text | Optional; parsed from receipt or user-entered |
| `active` | bool | false = archived/donated, hidden from suggestions |
| `wear_count` | int4 | Denormalized count updated by trigger |
| `last_worn_at` | timestamptz | Denormalized, updated by trigger |
| `ai_raw` | jsonb | Full Gemini classification response for debugging |

---

## outfits

AI-generated outfit suggestions. Stored so users can re-use past suggestions.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `user_id` | uuid | Owner |
| `item_ids` | uuid[] | Array of `clothing_items.id` in the outfit |
| `occasion` | text | What this outfit was generated for |
| `weather_snapshot` | jsonb | Temp, condition, humidity at generation time |
| `mood` | text | low-effort / normal / effort |
| `ai_reasoning` | text | One-sentence explanation from Gemini |
| `generated_at` | timestamptz | When suggestion was made |

---

## wear_log

Tracks every time a user wears an outfit or individual item.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `user_id` | uuid | Owner |
| `outfit_id` | uuid | References `outfits.id` (nullable if logging a single item) |
| `item_ids` | uuid[] | All items worn (denormalized for easy querying) |
| `worn_on` | date | Date worn |
| `notes` | text | Optional user note ("too hot for this") |

---

## packing_lists

Generated packing lists for trips.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `user_id` | uuid | Owner |
| `destination` | text | City or place name |
| `trip_start` | date | Departure date |
| `trip_end` | date | Return date |
| `weather_forecast` | jsonb | Forecast data used at generation time |
| `item_ids` | uuid[] | Recommended items from wardrobe |
| `nights` | int2 | Computed from trip dates |
| `generated_at` | timestamptz | When list was generated |
