import { useMemo } from 'react';
import {
  useCategoryStateQuery,
  useCreateCategoryMutation,
  useCreateSubCategoryMutation,
  useDeleteCategoryMutation,
  useDeleteSubCategoryMutation,
  useUpdateCategoryMutation,
  useUpdateSubCategoryMutation,
} from '@/features/categories/hooks/useCategoryQueries';

const EMPTY_CATEGORIES: Array<{ id: string; name: string; description: string; createdAt: string; updatedAt: string }> = [];
const EMPTY_SUBCATEGORIES: Array<{ id: string; categoryId: string; name: string; description: string; createdAt: string; updatedAt: string }> = [];

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong.';

export const useCategoryData = () => {
  const stateQuery = useCategoryStateQuery();
  const createCategoryMutation = useCreateCategoryMutation();
  const updateCategoryMutation = useUpdateCategoryMutation();
  const deleteCategoryMutation = useDeleteCategoryMutation();
  const createSubCategoryMutation = useCreateSubCategoryMutation();
  const updateSubCategoryMutation = useUpdateSubCategoryMutation();
  const deleteSubCategoryMutation = useDeleteSubCategoryMutation();

  const categories = stateQuery.data?.categories ?? EMPTY_CATEGORIES;
  const subCategories = stateQuery.data?.subCategories ?? EMPTY_SUBCATEGORIES;

  const getSubCategoryCount = useMemo(
    () =>
      subCategories.reduce<Record<string, number>>((accumulator, subCategory) => {
        accumulator[subCategory.categoryId] = (accumulator[subCategory.categoryId] ?? 0) + 1;
        return accumulator;
      }, {}),
    [subCategories],
  );

  const getCategorySubCategories = (categoryId: string) =>
    subCategories.filter((item) => item.categoryId === categoryId);

  const error =
    stateQuery.error ??
    createCategoryMutation.error ??
    updateCategoryMutation.error ??
    deleteCategoryMutation.error ??
    createSubCategoryMutation.error ??
    updateSubCategoryMutation.error ??
    deleteSubCategoryMutation.error;

  return {
    categories,
    subCategories,
    isLoading: stateQuery.isLoading,
    isMutating:
      createCategoryMutation.isPending ||
      updateCategoryMutation.isPending ||
      deleteCategoryMutation.isPending ||
      createSubCategoryMutation.isPending ||
      updateSubCategoryMutation.isPending ||
      deleteSubCategoryMutation.isPending,
    error: error ? getErrorMessage(error) : null,
    getSubCategoryCount,
    getCategorySubCategories,
    fetchData: async () => {
      await stateQuery.refetch();
    },
    createCategory: async (input: { name: string; description: string }) => {
      await createCategoryMutation.mutateAsync(input);
    },
    updateCategory: async (categoryId: string, input: { name: string; description: string }) => {
      await updateCategoryMutation.mutateAsync({ categoryId, input });
    },
    deleteCategory: async (categoryId: string) => {
      await deleteCategoryMutation.mutateAsync(categoryId);
    },
    createSubCategory: async (input: {
      categoryId: string;
      name: string;
      description: string;
    }) => {
      await createSubCategoryMutation.mutateAsync(input);
    },
    updateSubCategory: async (
      subCategoryId: string,
      input: { name: string; description: string },
    ) => {
      await updateSubCategoryMutation.mutateAsync({ subCategoryId, input });
    },
    deleteSubCategory: async (subCategoryId: string) => {
      await deleteSubCategoryMutation.mutateAsync(subCategoryId);
    },
  };
};
