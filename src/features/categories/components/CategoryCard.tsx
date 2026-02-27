import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import ConfirmDialog from '@/shared/components/ui/ConfirmDialog';
import type { Category } from '@/shared/types/category';
import { CategoryForm } from './CategoryForm';

interface CategoryCardProps {
  category: Category;
  subCategoryCount: number;
  isMutating: boolean;
  onView: () => void;
  onDelete: () => Promise<void>;
  onUpdate: (categoryId: string, payload: { name: string; description: string }) => Promise<void>;
}

export const CategoryCard = ({
  category,
  subCategoryCount,
  isMutating,
  onView,
  onDelete,
  onUpdate,
}: CategoryCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{category.description}</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500">
            {subCategoryCount} SubCategories
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onView}>
            View
          </Button>
          <Button variant="ghost" onClick={() => setIsEditing((current) => !current)}>
            {isEditing ? 'Close' : 'Edit'}
          </Button>
          <Button variant="danger" disabled={isMutating} onClick={() => setIsConfirmOpen(true)}>
            Delete
          </Button>
        </div>
      </div>

      {isEditing ? (
        <div className="mt-4 border-t border-slate-200 pt-4">
          <CategoryForm
            submitLabel="Update Category"
            initialValue={{ name: category.name, description: category.description }}
            isSubmitting={isMutating}
            onCancel={() => setIsEditing(false)}
            onSubmit={async (payload) => {
              await onUpdate(category.id, payload);
              setIsEditing(false);
            }}
          />
        </div>
      ) : null}

      <ConfirmDialog
        open={isConfirmOpen}
        title="Delete category"
        message={`Delete category "${category.name}" and all related subcategories?`}
        confirmLabel="Delete"
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          void onDelete();
        }}
      />
    </article>
  );
};
