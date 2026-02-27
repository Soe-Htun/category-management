import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoryService } from '@/features/categories/services/categoryService';
import type { CategoryInput, SubCategoryInput } from '@/shared/types/category';

export const categoriesQueryKey = ['categories-state'];

export const useCategoryStateQuery = () =>
  useQuery({
    queryKey: categoriesQueryKey,
    queryFn: async () => categoryService.getState(),
  });

export const useCreateCategoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CategoryInput) => categoryService.createCategory(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
  });
};

export const useUpdateCategoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ categoryId, input }: { categoryId: string; input: CategoryInput }) =>
      categoryService.updateCategory(categoryId, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
  });
};

export const useDeleteCategoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryId: string) => categoryService.deleteCategory(categoryId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
  });
};

export const useCreateSubCategoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SubCategoryInput) => categoryService.createSubCategory(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
  });
};

export const useUpdateSubCategoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      subCategoryId,
      input,
    }: {
      subCategoryId: string;
      input: Pick<SubCategoryInput, 'name' | 'description'>;
    }) => categoryService.updateSubCategory(subCategoryId, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
  });
};

export const useDeleteSubCategoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (subCategoryId: string) => categoryService.deleteSubCategory(subCategoryId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
  });
};
