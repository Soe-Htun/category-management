import { Outlet } from 'react-router-dom';
import { env } from '@/app/config/environment';

export const AppLayout = () => (
  <div className="min-h-screen bg-primary">
    <header className="w-full border-b border-primary-700 bg-gradient-to-r from-primary-700 to-primary-500 shadow-sm">
      <div className="w-full px-3 py-4 sm:px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-100">Ninja Van</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{env.appName}</h1>
      </div>
    </header>
    <main className="w-full px-4 py-6 sm:px-6">
      <Outlet />
    </main>
  </div>
);
