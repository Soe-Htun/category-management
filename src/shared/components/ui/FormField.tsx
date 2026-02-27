import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

const baseClassName =
  'mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200';

export const InputField = ({
  label,
  error,
  required = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  required?: boolean;
}) => (
  <label className="block text-sm text-slate-700">
    <span className="font-medium">
      {label}
      {required ? <span className="text-red-500"> *</span> : null}
    </span>
    <input
      {...props}
      aria-invalid={Boolean(error)}
      className={`${baseClassName} ${error ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-100' : ''}`}
    />
    {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
  </label>
);

export const TextAreaField = ({
  label,
  error,
  required = false,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  required?: boolean;
}) => (
  <label className="block text-sm text-slate-700">
    <span className="font-medium">
      {label}
      {required ? <span className="text-red-500"> *</span> : null}
    </span>
    <textarea
      {...props}
      aria-invalid={Boolean(error)}
      className={`${baseClassName} min-h-[96px] resize-y ${error ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-100' : ''}`}
    />
    {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
  </label>
);
