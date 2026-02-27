import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '@/shared/components/ui/ConfirmDialog';
import Modal from '@/shared/components/ui/Modal';
import Pagination from '@/shared/components/ui/Pagination';
import Icons from '@/shared/components/ui/Icons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/components/ui/StatusViews';
import type { SubCategory } from '@/shared/types/category';
import { CategoryForm } from '@/features/categories/components/CategoryForm';
import { useCategoryData } from '@/features/categories/hooks/useCategoryData';

const formatDate = (value: string) => new Date(value).toLocaleDateString();

export const CategoryDetailPage = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams<{ categoryId: string }>();
  const {
    categories,
    isLoading,
    isMutating,
    error,
    fetchData,
    getCategorySubCategories,
    createSubCategory,
    updateSubCategory,
    deleteSubCategory,
  } = useCategoryData();
  const [isCreateSubOpen, setIsCreateSubOpen] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState<SubCategory | null>(null);
  const [deletingSubCategory, setDeletingSubCategory] = useState<SubCategory | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  if (isLoading) {
    return <LoadingState message="Loading category details..." />;
  }

  if (!categoryId) {
    return <EmptyState title="Category not found" description="Invalid category URL." />;
  }

  const category = categories.find((item) => item.id === categoryId);

  if (!category) {
    return (
      <EmptyState
        title="Category not found"
        description="The category may have been removed or the URL is invalid."
      />
    );
  }

  const subCategories = getCategorySubCategories(categoryId);
  const totalPages = Math.max(1, Math.ceil(subCategories.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pagedSubCategories = subCategories.slice(start, start + pageSize);

  return (
    <section className="space-y-6">
      {error ? (
        <ErrorState
          message={error}
          action={
            <button
              type="button"
              onClick={() => void fetchData()}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Retry
            </button>
          }
        />
      ) : null}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
              aria-label="Back"
            >
              <Icons name="caret-left" className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-semibold text-slate-900">Category Detail</h2>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_220px]">
          <div className="rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50 to-white p-5">
            <div className="flex items-center gap-2 text-primary-700">
              <Icons name="info" className="h-4 w-4" />
              <p className="text-xs font-semibold uppercase tracking-wide">Category Information</p>
            </div>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{category.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{category.description}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">SubCategories</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{subCategories.length}</p>
            <p className="mt-1 text-xs text-slate-500">Linked to this category</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <h3 className="mt-6 text-lg font-semibold text-slate-900">SubCategory Management</h3>
          <button type="button" onClick={() => setIsCreateSubOpen(true)} className="btn-primary">
            <Icons name="plus" className="h-4 w-4" />
            Create
          </button>
        </div>

        {subCategories.length === 0 ? (
          <div className="mt-5">
            <EmptyState
              title="No subcategories yet"
              description="Click Create to add subcategories under this category."
            />
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Description</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Updated</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pagedSubCategories.map((subCategory) => (
                  <tr key={subCategory.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{subCategory.name}</td>
                    <td className="px-4 py-3 text-slate-600">{subCategory.description}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(subCategory.updatedAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingSubCategory(subCategory)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                          aria-label="Edit subcategory"
                        >
                          <Icons name="edit" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingSubCategory(subCategory)}
                          className="rounded-lg p-2 text-rose-500 transition hover:bg-rose-50"
                          aria-label="Delete subcategory"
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
        {subCategories.length > 5 ? (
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

      <Modal title="Create SubCategory" isOpen={isCreateSubOpen} onClose={() => setIsCreateSubOpen(false)}>
        <CategoryForm
          submitLabel="Create SubCategory"
          isSubmitting={isMutating}
          onCancel={() => setIsCreateSubOpen(false)}
          onSubmit={async (payload) => {
            await createSubCategory({ categoryId: category.id, ...payload });
            setIsCreateSubOpen(false);
          }}
        />
      </Modal>

      <Modal
        title="Edit SubCategory"
        isOpen={Boolean(editingSubCategory)}
        onClose={() => setEditingSubCategory(null)}
      >
        {editingSubCategory ? (
          <CategoryForm
            key={editingSubCategory.id}
            submitLabel="Save SubCategory"
            initialValue={{
              name: editingSubCategory.name,
              description: editingSubCategory.description,
            }}
            isSubmitting={isMutating}
            onCancel={() => setEditingSubCategory(null)}
            onSubmit={async (payload) => {
              await updateSubCategory(editingSubCategory.id, payload);
              setEditingSubCategory(null);
            }}
          />
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingSubCategory)}
        title="Delete subcategory"
        message={`Delete subcategory "${deletingSubCategory?.name ?? ''}"?`}
        confirmLabel="Delete"
        onCancel={() => setDeletingSubCategory(null)}
        onConfirm={() => {
          if (!deletingSubCategory) {
            return;
          }

          void deleteSubCategory(deletingSubCategory.id);
          setDeletingSubCategory(null);
        }}
      />
    </section>
  );
};
