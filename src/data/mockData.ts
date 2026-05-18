import type { ClothingItem, Outfit, Profile, WeatherSnapshot, WearLog } from '@/types';

const userId = 'demo-user';

export const mockProfile: Profile = {
  userId,
  name: 'Duracell',
  city: 'San Diego',
  notificationTime: '07:30',
  freeItemsLimit: 20,
  freeSuggestionsRemaining: 7,
  subscription: 'free'
};

export const mockWeather: WeatherSnapshot = {
  temperatureF: 72,
  condition: 'sunny',
  humidity: 48,
  city: mockProfile.city
};

export const mockWardrobe: ClothingItem[] = [
  {
    id: 'navy-tee', userId, photoUrl: 'mock://navy-tee.jpg', processedUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop',
    itemType: 'crew neck t-shirt', category: 'top', primaryColor: 'navy', formality: 1, season: ['spring','summer','fall'], occasions: ['casual','travel','gym'], fitStatus: 'fits', active: true, wearCount: 12, lastWornAt: '2026-05-12'
  },
  {
    id: 'oxford-shirt', userId, photoUrl: 'mock://oxford.jpg', processedUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop',
    itemType: 'oxford button-down', category: 'top', primaryColor: 'white', secondaryColor: 'blue', formality: 3, season: ['spring','summer','fall'], occasions: ['work','date','travel'], fitStatus: 'fits', active: true, wearCount: 7, lastWornAt: '2026-05-14'
  },
  {
    id: 'black-tee', userId, photoUrl: 'mock://black-tee.jpg', processedUrl: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&auto=format&fit=crop',
    itemType: 'plain t-shirt', category: 'top', primaryColor: 'black', formality: 1, season: ['spring','summer','fall'], occasions: ['casual','date','travel'], fitStatus: 'fits', active: true, wearCount: 18, lastWornAt: '2026-05-16'
  },
  {
    id: 'chinos', userId, photoUrl: 'mock://chinos.jpg', processedUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&auto=format&fit=crop',
    itemType: 'slim chinos', category: 'bottom', primaryColor: 'khaki', formality: 3, season: ['spring','summer','fall'], occasions: ['work','casual','date','travel'], fitStatus: 'fits', active: true, wearCount: 10, lastWornAt: '2026-05-13'
  },
  {
    id: 'black-jeans', userId, photoUrl: 'mock://black-jeans.jpg', processedUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop',
    itemType: 'black jeans', category: 'bottom', primaryColor: 'black', formality: 2, season: ['spring','fall','winter'], occasions: ['casual','date','travel'], fitStatus: 'tight', active: true, wearCount: 21, lastWornAt: '2026-05-15'
  },
  {
    id: 'linen-shorts', userId, photoUrl: 'mock://linen-shorts.jpg', processedUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&auto=format&fit=crop',
    itemType: 'linen shorts', category: 'bottom', primaryColor: 'stone', formality: 1, season: ['summer'], occasions: ['casual','travel'], fitStatus: 'fits', active: true, wearCount: 4, lastWornAt: '2026-05-10'
  },
  {
    id: 'denim-jacket', userId, photoUrl: 'mock://denim-jacket.jpg', processedUrl: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500&auto=format&fit=crop',
    itemType: 'denim jacket', category: 'outerwear', primaryColor: 'blue', formality: 2, season: ['spring','fall'], occasions: ['casual','date','travel'], fitStatus: 'fits', active: true, wearCount: 8, lastWornAt: '2026-05-09'
  },
  {
    id: 'white-sneakers', userId, photoUrl: 'mock://sneakers.jpg', processedUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop',
    itemType: 'low-top sneakers', category: 'shoes', primaryColor: 'white', formality: 2, season: ['spring','summer','fall'], occasions: ['casual','date','travel'], fitStatus: 'fits', active: true, wearCount: 29, lastWornAt: '2026-05-16'
  },
  {
    id: 'loafers', userId, photoUrl: 'mock://loafers.jpg', processedUrl: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&auto=format&fit=crop',
    itemType: 'leather loafers', category: 'shoes', primaryColor: 'brown', formality: 4, season: ['spring','summer','fall'], occasions: ['work','date','travel'], fitStatus: 'fits', active: true, wearCount: 5, lastWornAt: '2026-05-08'
  },
  {
    id: 'old-hoodie', userId, photoUrl: 'mock://hoodie.jpg', processedUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop',
    itemType: 'hoodie', category: 'outerwear', primaryColor: 'gray', formality: 1, season: ['fall','winter'], occasions: ['casual','gym'], fitStatus: 'oversized', active: false, wearCount: 2
  }
];

export const mockWearLog: WearLog[] = [
  { id: 'wear-1', userId, itemIds: ['black-tee', 'black-jeans', 'white-sneakers'], wornOn: '2026-05-16' },
  { id: 'wear-2', userId, itemIds: ['oxford-shirt', 'chinos', 'loafers'], wornOn: '2026-05-14' }
];

export const mockOutfits: Outfit[] = [];
