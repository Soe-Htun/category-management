# Ninja Van Category Management

Frontend technical assignment built with React + TypeScript + Vite.

## Objective

Manage `Category` and `SubCategory` with a one-to-many relationship using a scalable, feature-based architecture.

## Features

1. Category
- List categories in table view
- Create category (modal form)
- Update category (modal form)
- Delete category with confirmation dialog
- Navigate to category detail page

2. SubCategory
- List subcategories under selected category
- Create subcategory (modal form)
- Update subcategory (modal form)
- Delete subcategory with confirmation dialog

3. Validation and states
- Required field indicator with red `*`
- Input error border and message styling
- Loading state
- Error state
- Empty state

4. UI and layout
- Full-width header + content layout with `<Outlet />`
- Table-based UI (list and detail)
- Reusable UI components (`Modal`, `ConfirmDialog`, `Button`, `Pagination`, `FormField`, `Icons`)
- Primary color theme via Tailwind config

5. Routing
- `/` category list
- `/categories/:categoryId` category detail
- `*` not found page (`<Route path="*" element={<NotFoundPage />} />`)

## Libraries Used

- `react`, `react-dom`
- `typescript`
- `vite`
- `react-router-dom`
- `tailwindcss`, `@tailwindcss/vite`
- `@tanstack/react-query`
- `axios`
- `zod`
- `@reduxjs/toolkit`, `react-redux`
- `eslint`, `typescript-eslint`

## Project Structure

```text
src/
  app/
    config/                # app-level environment mapping
      environment.ts
    layouts/               # shared app shell (header + outlet)
      AppLayout.tsx
    providers/             # global providers (React Query, etc.)
      AppProviders.tsx
  router/
    AppRouter.tsx          # central route configuration
  features/
    categories/
      components/          # feature UI components
      hooks/               # feature hooks (query + composition hooks)
      mocks/               # mock datasets for fake API responses
      pages/               # feature pages/screens
      services/            # service layer + schemas for data access
  pages/
    NotFoundPage.tsx       # global fallback page
  shared/
    api/
      http.ts              # reusable axios client
    components/
      form/                # reusable form-specific components
      ui/                  # reusable generic UI components
    types/
      category.ts          # shared domain types
    utils/
      validation.ts        # shared validation helpers
  store/
    index.ts               # Redux store config
    hooks.ts               # typed redux hooks
    slices/                # Redux slices by domain
```

## Architecture

- `app/`: application composition layer (layout, providers, environment).
- `router/`: all route declarations and page wiring.
- `features/`: domain-first modules. Each feature owns its pages, components, hooks, mocks, and services.
- `shared/`: cross-feature reusable code (UI, form inputs, http client, types, utilities).
- `store/`: Redux store setup and slices for scalable state management.

## Data Flow

- API/service layer is centralized in `features/categories/services`.
- Reusable HTTP client is in `shared/api/http.ts`.
- Server-state flow uses React Query (`useQuery`, `useMutation`, cache invalidation).
- Redux store structure is included under `store/` for scalable state organization.

React Query defaults (`src/app/providers/AppProviders.tsx`):
- `staleTime: 15_000` (query data is fresh for 15 seconds)
- `refetchOnWindowFocus: true` (if data is stale, refetch when returning to tab)

## Mock API Strategy

No real backend endpoint is required for now.

Current mock pattern:

```ts
const url = `data:,${encodeURIComponent(JSON.stringify(data))}` as const;
return http.get(url);
```

When backend is ready, replace mock section in service methods with real endpoints.

## Environment

Add this to `.env`:

```env
VITE_APP_NAME="Ninja Van Category Management"
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```
