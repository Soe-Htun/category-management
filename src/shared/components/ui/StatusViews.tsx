import type { ReactNode } from 'react';

export const LoadingState = ({ message = 'Loading data...' }: { message?: string }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
    <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900" />
    <p className="mt-3 text-sm text-slate-600">{message}</p>
  </div>
);

export const ErrorState = ({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) => (
  <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 shadow-sm">
    <p className="font-semibold">Something went wrong</p>
    <p className="mt-1">{message}</p>
    {action ? <div className="mt-3">{action}</div> : null}
  </div>
);

export const EmptyState = ({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) => (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
    <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
    <p className="mt-2 text-sm text-slate-600">{description}</p>
    {action ? <div className="mt-4">{action}</div> : null}
  </div>
);
