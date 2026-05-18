import { classifyClothingImage } from '@/services/classification';

describe('classifyClothingImage', () => {
  it('returns editable structured garment metadata for MVP review flow', async () => {
    const result = await classifyClothingImage('mock://navy-tee.jpg');

    expect(result.category).toBe('top');
    expect(result.itemType).toContain('shirt');
    expect(result.formality).toBeGreaterThanOrEqual(1);
    expect(result.formality).toBeLessThanOrEqual(5);
    expect(result.season.length).toBeGreaterThan(0);
    expect(result.occasions.length).toBeGreaterThan(0);
  });
});
