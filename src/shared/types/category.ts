export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubCategory {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryInput {
  name: string;
  description: string;
}

export interface SubCategoryInput {
  categoryId: string;
  name: string;
  description: string;
}

export interface CategoryState {
  categories: Category[];
  subCategories: SubCategory[];
}
