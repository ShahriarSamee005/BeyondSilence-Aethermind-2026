import { categories } from '@/data/categories';
import { signs } from '@/data/signs';
import type { LessonService } from '@/services/types';

export const mockLessonService: LessonService = {
  async listCategories() {
    return categories;
  },
  async getCategory(id) {
    return categories.find((c) => c.id === id) ?? null;
  },
  async getSign(id) {
    return signs.find((s) => s.id === id) ?? null;
  },
  async listSigns(categoryId) {
    return categoryId ? signs.filter((s) => s.categoryId === categoryId) : signs;
  },
};
