import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { InputField, TextAreaField } from '@/shared/components/ui/FormField';
import type { CategoryInput } from '@/shared/types/category';
import { hasValidationErrors, validateCategoryForm } from '@/shared/utils/validation';

interface CategoryFormProps {
  submitLabel: string;
  initialValue?: CategoryInput;
  isSubmitting?: boolean;
  onSubmit: (value: CategoryInput) => Promise<void>;
  onCancel?: () => void;
}

const defaultValue: CategoryInput = {
  name: '',
  description: '',
};

export const CategoryForm = ({
  submitLabel,
  initialValue = defaultValue,
  isSubmitting = false,
  onSubmit,
  onCancel,
}: CategoryFormProps) => {
  const [value, setValue] = useState<CategoryInput>(initialValue);
  const [errors, setErrors] = useState<Partial<Record<keyof CategoryInput, string>>>({});

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateCategoryForm(value);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    await onSubmit({
      name: value.name.trim(),
      description: value.description.trim(),
    });

    if (!initialValue.name) {
      setValue(defaultValue);
      setErrors({});
    }
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <InputField
        label="Name"
        required
        value={value.name}
        onChange={(event) => setValue((current) => ({ ...current, name: event.target.value }))}
        placeholder="Enter a category name"
        error={errors.name}
      />
      <TextAreaField
        label="Description"
        required
        value={value.description}
        onChange={(event) =>
          setValue((current) => ({ ...current, description: event.target.value }))
        }
        placeholder="Describe this category"
        error={errors.description}
      />
      <div className="flex justify-end gap-2">
        {onCancel ? (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  );
};
