import type { CategoryInput } from '@/shared/types/category';

export const validateCategoryForm = (input: CategoryInput) => {
  const errors: Partial<Record<keyof CategoryInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Name is required.';
  } else if (input.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (input.name.trim().length > 50) {
    errors.name = 'Name must be 50 characters or fewer.';
  }

  if (!input.description.trim()) {
    errors.description = 'Description is required.';
  } else if (input.description.trim().length > 160) {
    errors.description = 'Description must be 160 characters or fewer.';
  }

  return errors;
};

export const hasValidationErrors = (errors: Record<string, string | undefined>) =>
  Object.values(errors).some(Boolean);
