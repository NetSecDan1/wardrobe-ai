export type Category = 'top' | 'bottom' | 'outerwear' | 'shoes' | 'accessory';
export type Season = 'spring' | 'summer' | 'fall' | 'winter';
export type Occasion = 'work' | 'casual' | 'date' | 'travel' | 'gym';
export type Mood = 'low-effort' | 'normal' | 'effort';
export type FitStatus = 'fits' | 'tight' | 'oversized' | null;

export type ClothingItem = {
  id: string;
  userId: string;
  photoUrl: string;
  processedUrl: string;
  itemType: string;
  category: Category;
  primaryColor: string;
  secondaryColor?: string;
  formality: 1 | 2 | 3 | 4 | 5;
  season: Season[];
  occasions: Occasion[];
  fitStatus: FitStatus;
  brand?: string;
  active: boolean;
  wearCount: number;
  lastWornAt?: string;
  aiRaw?: Record<string, unknown>;
};

export type WeatherSnapshot = {
  temperatureF: number;
  condition: 'sunny' | 'cloudy' | 'rain' | 'snow' | 'wind';
  humidity: number;
  city: string;
};

export type Outfit = {
  id: string;
  userId: string;
  itemIds: string[];
  items: ClothingItem[];
  occasion: Occasion;
  weatherSnapshot: WeatherSnapshot;
  mood: Mood;
  reasoning: string;
  generatedAt: string;
};

export type WearLog = {
  id: string;
  userId: string;
  outfitId?: string;
  itemIds: string[];
  wornOn: string;
  notes?: string;
};

export type Profile = {
  userId: string;
  name: string;
  city: string;
  notificationTime: string;
  freeItemsLimit: number;
  freeSuggestionsRemaining: number;
  subscription: 'free' | 'pro';
};
