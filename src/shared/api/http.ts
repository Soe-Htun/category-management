import axios, { type AxiosAdapter, type AxiosRequestConfig } from 'axios';

const base = axios.create({
  baseURL: '/api',
});

export const http = {
  get: async <T>(url: string, config?: AxiosRequestConfig) => {
    // Mock JSON mode: keep API shape without requiring real endpoints.
    if (url.startsWith('data:,')) {
      const response = await fetch(url);
      return (await response.json()) as T;
    }

    const response = await base.get<T>(url, config);
    return response.data;
  },
  post: <T>(url: string, payload?: unknown, config?: AxiosRequestConfig) =>
    base.post<T>(url, payload, config).then((response) => response.data),
  put: <T>(url: string, payload?: unknown, config?: AxiosRequestConfig) =>
    base.put<T>(url, payload, config).then((response) => response.data),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    base.delete<T>(url, config).then((response) => response.data),
};

export type { AxiosAdapter };
