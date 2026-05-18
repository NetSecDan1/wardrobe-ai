import { mockWardrobe, mockWeather } from '@/data/mockData';
import { generateDailyOutfits } from '@/services/outfitEngine';

describe('generateDailyOutfits', () => {
  it('returns exactly three complete outfits from active wardrobe items', () => {
    const outfits = generateDailyOutfits({
      wardrobe: mockWardrobe,
      weather: mockWeather,
      mood: 'normal',
      occasion: 'work'
    });

    expect(outfits).toHaveLength(3);
    for (const outfit of outfits) {
      expect(outfit.itemIds.length).toBeGreaterThanOrEqual(3);
      expect(outfit.items.some((item) => item.category === 'top')).toBe(true);
      expect(outfit.items.some((item) => item.category === 'bottom')).toBe(true);
      expect(outfit.items.some((item) => item.category === 'shoes')).toBe(true);
      expect(outfit.items.every((item) => item.active)).toBe(true);
    }
  });

  it('prioritizes warm-weather items when the day is hot', () => {
    const outfits = generateDailyOutfits({
      wardrobe: mockWardrobe,
      weather: { ...mockWeather, temperatureF: 86, condition: 'sunny' },
      mood: 'low-effort',
      occasion: 'casual'
    });

    expect(outfits[0].items.some((item) => item.season.includes('summer'))).toBe(true);
    expect(outfits[0].reasoning.toLowerCase()).toContain('warm');
  });
});
