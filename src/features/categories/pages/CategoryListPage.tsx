import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import ConfirmDialog from '@/shared/components/ui/ConfirmDialog';
import Modal from '@/shared/components/ui/Modal';
import Pagination from '@/shared/components/ui/Pagination';
import Icons from '@/shared/components/ui/Icons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/components/ui/StatusViews';
import type { Category } from '@/shared/types/category';
import { CategoryForm } from '@/features/categories/components/CategoryForm';
import { useCategoryData } from '@/features/categories/hooks/useCategoryData';

const formatDate = (value: string) => new Date(value).toLocaleDateString();

export const CategoryListPage = () => {
  const navigate = useNavigate();
  const {
    categories,
    getSubCategoryCount,
    isLoading,
    isMutating,
    error,
    fetchData,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useCategoryData();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const totalPages = Math.max(1, Math.ceil(categories.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pagedCategories = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return categories.slice(start, start + pageSize);
  }, [categories, currentPage, pageSize]);

  if (isLoading) {
    return <LoadingState message="Loading categories..." />;
  }

  return (
    <section className="space-y-6">
      {error ? (
        <ErrorState
          message={error}
          action={
            <Button variant="secondary" onClick={() => void fetchData()}>
              Retry
            </Button>
          }
        />
      ) : null}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Category Listing</h2>
            <p className="mt-1 text-sm text-slate-600">Manage categories with scalable table workflows.</p>
          </div>
          <button type="button" onClick={() => setIsCreateOpen(true)} className="btn-primary">
            <Icons name="plus" className="h-4 w-4" />
            Create
          </button>
        </div>

        {categories.length === 0 ? (
          <div className="mt-5">
            <EmptyState title="No categories yet" description="Click Create to add your first category." />
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Description</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">SubCategories</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Updated</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pagedCategories.map((category) => (
                  <tr key={category.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{category.name}</td>
                    <td className="px-4 py-3 text-slate-600">{category.description}</td>
                    <td className="px-4 py-3 text-slate-600">{getSubCategoryCount[category.id] ?? 0}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(category.updatedAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => navigate(`/categories/${encodeURIComponent(category.id)}`)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                          aria-label="View category"
                        >
                          <Icons name="eye" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCategory(category)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                          aria-label="Edit category"
                        >
                          <Icons name="edit" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingCategory(category)}
                          className="rounded-lg p-2 text-rose-500 transition hover:bg-rose-50"
                          aria-label="Delete category"
                        >
                          <Icons name="trash" className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {categories.length > 5 ? (
          <div className="mt-4">
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              pageSize={pageSize}
              pageSizeOptions={[5, 10, 20, 50]}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
            />
          </div>
        ) : null}
      </div>

      <Modal title="Create Category" isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)}>
        <CategoryForm
          submitLabel="Create Category"
          isSubmitting={isMutating}
          onCancel={() => setIsCreateOpen(false)}
          onSubmit={async (value) => {
            await createCategory(value);
            setIsCreateOpen(false);
          }}
        />
      </Modal>

      <Modal title="Edit Category" isOpen={Boolean(editingCategory)} onClose={() => setEditingCategory(null)}>
        {editingCategory ? (
          <CategoryForm
            key={editingCategory.id}
            submitLabel="Save Category"
            initialValue={{ name: editingCategory.name, description: editingCategory.description }}
            isSubmitting={isMutating}
            onCancel={() => setEditingCategory(null)}
            onSubmit={async (payload) => {
              await updateCategory(editingCategory.id, payload);
              setEditingCategory(null);
            }}
          />
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingCategory)}
        title="Delete category"
        message={`Delete category "${deletingCategory?.name ?? ''}" and all related subcategories?`}
        confirmLabel="Delete"
        onCancel={() => setDeletingCategory(null)}
        onConfirm={() => {
          if (!deletingCategory) {
            return;
          }

          void deleteCategory(deletingCategory.id);
          setDeletingCategory(null);
        }}
      />
    </section>
  );
};
