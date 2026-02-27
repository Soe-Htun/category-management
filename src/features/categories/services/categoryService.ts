import { initialCategoryState } from '@/features/categories/mocks/categoryMockData';
import {
  categoryInputSchema,
  categorySchema,
  categoryStateSchema,
  subCategoryInputSchema,
  subCategorySchema,
} from '@/features/categories/services/categorySchemas';
import { http } from '@/shared/api/http';
import type { Category, CategoryInput, CategoryState, SubCategory, SubCategoryInput } from '@/shared/types/category';
import { createId } from '@/shared/utils/id';

const nowIso = () => new Date().toISOString();

let mockState: CategoryState = {
  categories: initialCategoryState.categories.map((item) => ({ ...item })),
  subCategories: initialCategoryState.subCategories.map((item) => ({ ...item })),
};

const cloneState = (state: CategoryState): CategoryState => ({
  categories: state.categories.map((item) => ({ ...item })),
  subCategories: state.subCategories.map((item) => ({ ...item })),
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const requestMockJson = async <T>(data: T): Promise<T> => {
  // TODO: replace with actual API call once backend is ready.
  // Example: return http.get<T>('/categories');
  const url = `data:,${encodeURIComponent(JSON.stringify(data))}` as const;
  return http.get<T>(url);
};

const getCategoryByIdOrThrow = (id: string) => {
  const category = mockState.categories.find((item) => item.id === id);

  if (!category) {
    throw new Error('Category not found.');
  }

  return category;
};

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    await wait(350);
    const data = await requestMockJson(cloneState(mockState).categories);
    return data.map((item) => categorySchema.parse(item));
  },

  getById: async (id: string): Promise<Category> => {
    await wait(350);
    const category = getCategoryByIdOrThrow(id);
    const data = await requestMockJson({ ...category });
    return categorySchema.parse(data);
  },

  getState: async (): Promise<CategoryState> => {
    await wait(350);
    const data = await requestMockJson(cloneState(mockState));
    return categoryStateSchema.parse(data);
  },

  createCategory: async (input: CategoryInput): Promise<Category> => {
    await wait(350);
    const payload = categoryInputSchema.parse(input);

    const category: Category = {
      id: createId(),
      name: payload.name.trim(),
      description: payload.description.trim(),
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };

    mockState = {
      ...mockState,
      categories: [category, ...mockState.categories],
    };

    const data = await requestMockJson(category);
    return categorySchema.parse(data);
  },

  updateCategory: async (categoryId: string, input: CategoryInput): Promise<Category> => {
    await wait(350);
    const payload = categoryInputSchema.parse(input);
    getCategoryByIdOrThrow(categoryId);

    let updated: Category | null = null;

    mockState = {
      ...mockState,
      categories: mockState.categories.map((item) => {
        if (item.id !== categoryId) {
          return item;
        }

        updated = {
          ...item,
          name: payload.name.trim(),
          description: payload.description.trim(),
          updatedAt: nowIso(),
        };

        return updated;
      }),
    };

    if (!updated) {
      throw new Error('Failed to update category.');
    }

    const data = await requestMockJson(updated);
    return categorySchema.parse(data);
  },

  deleteCategory: async (categoryId: string): Promise<void> => {
    await wait(350);
    getCategoryByIdOrThrow(categoryId);

    mockState = {
      categories: mockState.categories.filter((item) => item.id !== categoryId),
      subCategories: mockState.subCategories.filter((item) => item.categoryId !== categoryId),
    };

    await requestMockJson({ success: true });
  },

  createSubCategory: async (input: SubCategoryInput): Promise<SubCategory> => {
    await wait(350);
    const payload = subCategoryInputSchema.parse(input);
    getCategoryByIdOrThrow(payload.categoryId);

    const subCategory: SubCategory = {
      id: createId(),
      categoryId: payload.categoryId,
      name: payload.name.trim(),
      description: payload.description.trim(),
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };

    mockState = {
      ...mockState,
      subCategories: [subCategory, ...mockState.subCategories],
    };

    const data = await requestMockJson(subCategory);
    return subCategorySchema.parse(data);
  },

  updateSubCategory: async (
    subCategoryId: string,
    input: Pick<SubCategoryInput, 'name' | 'description'>,
  ): Promise<SubCategory> => {
    await wait(350);
    const payload = categoryInputSchema.parse(input);

    let updated: SubCategory | null = null;

    mockState = {
      ...mockState,
      subCategories: mockState.subCategories.map((item) => {
        if (item.id !== subCategoryId) {
          return item;
        }

        updated = {
          ...item,
          name: payload.name.trim(),
          description: payload.description.trim(),
          updatedAt: nowIso(),
        };

        return updated;
      }),
    };

    if (!updated) {
      throw new Error('SubCategory not found.');
    }

    const data = await requestMockJson(updated);
    return subCategorySchema.parse(data);
  },

  deleteSubCategory: async (subCategoryId: string): Promise<void> => {
    await wait(350);
    const exists = mockState.subCategories.some((item) => item.id === subCategoryId);

    if (!exists) {
      throw new Error('SubCategory not found.');
    }

    mockState = {
      ...mockState,
      subCategories: mockState.subCategories.filter((item) => item.id !== subCategoryId),
    };

    await requestMockJson({ success: true });
  },
};
