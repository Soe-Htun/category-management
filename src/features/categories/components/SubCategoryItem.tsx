import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import ConfirmDialog from '@/shared/components/ui/ConfirmDialog';
import { CategoryForm } from './CategoryForm';
import type { SubCategory } from '@/shared/types/category';

interface SubCategoryItemProps {
  subCategory: SubCategory;
  isMutating: boolean;
  onUpdate: (subCategoryId: string, payload: { name: string; description: string }) => Promise<void>;
  onDelete: () => Promise<void>;
}

export const SubCategoryItem = ({
  subCategory,
  isMutating,
  onUpdate,
  onDelete,
}: SubCategoryItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold text-slate-900">{subCategory.name}</h4>
          <p className="mt-1 text-sm text-slate-600">{subCategory.description}</p>
        </div>
        <div className="flex gap-2">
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
            submitLabel="Update SubCategory"
            initialValue={{ name: subCategory.name, description: subCategory.description }}
            isSubmitting={isMutating}
            onCancel={() => setIsEditing(false)}
            onSubmit={async (payload) => {
              await onUpdate(subCategory.id, payload);
              setIsEditing(false);
            }}
          />
        </div>
      ) : null}

      <ConfirmDialog
        open={isConfirmOpen}
        title="Delete subcategory"
        message={`Delete subcategory "${subCategory.name}"?`}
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
