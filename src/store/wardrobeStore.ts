import { create } from 'zustand';
import { mockProfile, mockWardrobe, mockWearLog, mockWeather } from '@/data/mockData';
import { classifyClothingImage, removeBackground } from '@/services/classification';
import { generateDailyOutfits } from '@/services/outfitEngine';
import type { Category, ClothingItem, FitStatus, Mood, Occasion, Outfit, Profile, WeatherSnapshot, WearLog } from '@/types';

type State = {
  profile: Profile;
  wardrobe: ClothingItem[];
  wearLog: WearLog[];
  weather: WeatherSnapshot;
  mood: Mood;
  occasion: Occasion;
  outfits: Outfit[];
  selectedCategory: Category | 'all';
  processing: boolean;
  setMood: (mood: Mood) => void;
  setOccasion: (occasion: Occasion) => void;
  setCategory: (category: Category | 'all') => void;
  addMockItem: (imageUri?: string) => Promise<ClothingItem>;
  generateOutfits: () => void;
  logOutfit: (outfit: Outfit) => void;
  updateFitStatus: (itemId: string, fitStatus: FitStatus) => void;
};

export const useWardrobeStore = create<State>((set, get) => ({
  profile: mockProfile,
  wardrobe: mockWardrobe,
  wearLog: mockWearLog,
  weather: mockWeather,
  mood: 'normal',
  occasion: 'work',
  outfits: [],
  selectedCategory: 'all',
  processing: false,
  setMood: (mood) => set({ mood }),
  setOccasion: (occasion) => set({ occasion }),
  setCategory: (selectedCategory) => set({ selectedCategory }),
  addMockItem: async (imageUri = 'mock://navy-tee.jpg') => {
    set({ processing: true });
    const processedUrl = await removeBackground(imageUri);
    const classification = await classifyClothingImage(imageUri);
    const item: ClothingItem = {
      id: `item-${Date.now()}`,
      userId: get().profile.userId,
      photoUrl: imageUri,
      processedUrl,
      wearCount: 0,
      active: true,
      ...classification
    };
    set((state) => ({ wardrobe: [item, ...state.wardrobe], processing: false }));
    return item;
  },
  generateOutfits: () => {
    const { wardrobe, weather, mood, occasion } = get();
    set({ outfits: generateDailyOutfits({ wardrobe, weather, mood, occasion }) });
  },
  logOutfit: (outfit) => {
    const wornOn = new Date().toISOString().slice(0, 10);
    const log: WearLog = { id: `wear-${Date.now()}`, userId: outfit.userId, outfitId: outfit.id, itemIds: outfit.itemIds, wornOn };
    set((state) => ({
      wearLog: [log, ...state.wearLog],
      wardrobe: state.wardrobe.map((item) => outfit.itemIds.includes(item.id) ? { ...item, wearCount: item.wearCount + 1, lastWornAt: wornOn } : item)
    }));
  },
  updateFitStatus: (itemId, fitStatus) => set((state) => ({
    wardrobe: state.wardrobe.map((item) => item.id === itemId ? { ...item, fitStatus } : item)
  }))
}));
