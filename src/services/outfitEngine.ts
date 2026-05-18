import type { ClothingItem, Mood, Occasion, Outfit, Season, WeatherSnapshot } from '@/types';

type Args = {
  wardrobe: ClothingItem[];
  weather: WeatherSnapshot;
  mood: Mood;
  occasion: Occasion;
};

export function generateDailyOutfits({ wardrobe, weather, mood, occasion }: Args): Outfit[] {
  const active = wardrobe.filter((item) => item.active);
  const season = seasonForWeather(weather.temperatureF);
  const candidateSets = [
    { name: 'Best match', formalityBias: occasion === 'work' ? 3 : occasion === 'date' ? 2 : 1 },
    { name: 'Comfort pick', formalityBias: mood === 'effort' ? 3 : 1 },
    { name: 'Wildcard', formalityBias: 2 }
  ];

  return candidateSets.map((set, index) => {
    const items = chooseCompleteOutfit(active, season, occasion, set.formalityBias, index);
    return {
      id: `outfit-${Date.now()}-${index}`,
      userId: items[0]?.userId ?? 'demo-user',
      itemIds: items.map((item) => item.id),
      items,
      occasion,
      weatherSnapshot: weather,
      mood,
      reasoning: buildReasoning(weather, mood, occasion, set.name),
      generatedAt: new Date().toISOString()
    };
  });
}

function chooseCompleteOutfit(items: ClothingItem[], season: Season, occasion: Occasion, formalityBias: number, offset: number): ClothingItem[] {
  const top = pick(items, 'top', season, occasion, formalityBias, offset);
  const bottom = pick(items, 'bottom', season, occasion, formalityBias, offset);
  const shoes = pick(items, 'shoes', season, occasion, formalityBias, offset);
  const outerwear = season === 'winter' || season === 'fall' ? pick(items, 'outerwear', season, occasion, formalityBias, offset) : undefined;
  return [top, bottom, shoes, outerwear].filter(Boolean) as ClothingItem[];
}

function pick(items: ClothingItem[], category: ClothingItem['category'], season: Season, occasion: Occasion, formalityBias: number, offset: number): ClothingItem | undefined {
  const ranked = items
    .filter((item) => item.category === category)
    .sort((a, b) => score(b, season, occasion, formalityBias) - score(a, season, occasion, formalityBias));
  return ranked[offset % Math.max(ranked.length, 1)];
}

function score(item: ClothingItem, season: Season, occasion: Occasion, formalityBias: number): number {
  return (
    (item.season.includes(season) ? 5 : 0) +
    (item.occasions.includes(occasion) ? 4 : 0) +
    (5 - Math.abs(item.formality - formalityBias)) +
    Math.max(0, 4 - item.wearCount / 8)
  );
}

function seasonForWeather(tempF: number): Season {
  if (tempF >= 78) return 'summer';
  if (tempF >= 62) return 'spring';
  if (tempF >= 45) return 'fall';
  return 'winter';
}

function buildReasoning(weather: WeatherSnapshot, mood: Mood, occasion: Occasion, label: string): string {
  const temperatureNote = weather.temperatureF >= 78 ? 'warm weather calls for lighter summer pieces' : weather.temperatureF <= 55 ? 'cool weather needs more coverage' : 'mild weather gives you flexible layers';
  return `${label}: ${temperatureNote}, tuned for ${occasion} with a ${mood} energy level.`;
}
