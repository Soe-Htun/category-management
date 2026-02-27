import { AppLayout } from '@/app/layouts/AppLayout';
import { CategoryDetailPage } from '@/features/categories/pages/CategoryDetailPage';
import { CategoryListPage } from '@/features/categories/pages/CategoryListPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { Route, Routes } from 'react-router-dom';

export const AppRouter = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<CategoryListPage />} />
      <Route path="categories/:categoryId" element={<CategoryDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
