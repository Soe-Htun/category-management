import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Category, CategoryState, SubCategory } from '@/shared/types/category';

interface CategoriesState extends CategoryState {
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
}

const initialState: CategoriesState = {
  categories: [],
  subCategories: [],
  isLoading: true,
  isMutating: false,
  error: null,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setMutating: (state, action: PayloadAction<boolean>) => {
      state.isMutating = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setState: (state, action: PayloadAction<CategoryState>) => {
      state.categories = action.payload.categories;
      state.subCategories = action.payload.subCategories;
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories.unshift(action.payload);
    },
    replaceCategory: (state, action: PayloadAction<Category>) => {
      state.categories = state.categories.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
    },
    removeCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter((item) => item.id !== action.payload);
      state.subCategories = state.subCategories.filter((item) => item.categoryId !== action.payload);
    },
    addSubCategory: (state, action: PayloadAction<SubCategory>) => {
      state.subCategories.unshift(action.payload);
    },
    replaceSubCategory: (state, action: PayloadAction<SubCategory>) => {
      state.subCategories = state.subCategories.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
    },
    removeSubCategory: (state, action: PayloadAction<string>) => {
      state.subCategories = state.subCategories.filter((item) => item.id !== action.payload);
    },
  },
});

export const {
  setLoading,
  setMutating,
  setError,
  setState,
  addCategory,
  replaceCategory,
  removeCategory,
  addSubCategory,
  replaceSubCategory,
  removeSubCategory,
} = categoriesSlice.actions;

export const categoriesReducer = categoriesSlice.reducer;
