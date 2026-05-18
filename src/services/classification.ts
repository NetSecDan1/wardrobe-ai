import type { ClothingItem } from '@/types';

type Classification = Pick<ClothingItem, 'itemType' | 'category' | 'primaryColor' | 'secondaryColor' | 'formality' | 'season' | 'occasions' | 'fitStatus' | 'aiRaw'>;

export async function removeBackground(imageUri: string): Promise<string> {
  // MVP mock: Photoroom API slot. Keeps UI/data flow real without requiring a key.
  return imageUri.startsWith('mock://') ? imageUri.replace('mock://', 'processed://') : imageUri;
}

export async function classifyClothingImage(imageUri: string): Promise<Classification> {
  const lower = imageUri.toLowerCase();

  if (lower.includes('shoe') || lower.includes('sneaker')) {
    return base({ itemType: 'low-top sneakers', category: 'shoes', primaryColor: 'white', formality: 2, season: ['spring', 'summer', 'fall'], occasions: ['casual', 'travel', 'date'] });
  }

  if (lower.includes('jean')) {
    return base({ itemType: 'black jeans', category: 'bottom', primaryColor: 'black', formality: 2, season: ['spring', 'fall', 'winter'], occasions: ['casual', 'date', 'travel'] });
  }

  if (lower.includes('shirt') || lower.includes('tee')) {
    return base({ itemType: 'crew neck shirt', category: 'top', primaryColor: lower.includes('navy') ? 'navy' : 'black', formality: 1, season: ['spring', 'summer', 'fall'], occasions: ['casual', 'travel', 'gym'] });
  }

  return base({ itemType: 'casual shirt', category: 'top', primaryColor: 'blue', formality: 2, season: ['spring', 'summer', 'fall'], occasions: ['casual', 'travel'] });
}

function base(input: Omit<Classification, 'fitStatus' | 'aiRaw'>): Classification {
  return {
    ...input,
    fitStatus: null,
    aiRaw: {
      provider: 'mock-gemini-2.5-flash',
      confidence: 0.88,
      editable: true
    }
  };
}
