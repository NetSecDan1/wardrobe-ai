import { mockWeather } from '@/data/mockData';
import type { WeatherSnapshot } from '@/types';

export async function getTodayWeather(city = mockWeather.city): Promise<WeatherSnapshot> {
  return { ...mockWeather, city };
}
