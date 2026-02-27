import { z } from 'zod';

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const subCategorySchema = z.object({
  id: z.string(),
  categoryId: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const categoryStateSchema = z.object({
  categories: z.array(categorySchema),
  subCategories: z.array(subCategorySchema),
});

export const categoryInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
});

export const subCategoryInputSchema = z.object({
  categoryId: z.string(),
  name: z.string().min(1),
  description: z.string().min(1),
});

export type CategoryInputDto = z.infer<typeof categoryInputSchema>;
export type SubCategoryInputDto = z.infer<typeof subCategoryInputSchema>;
