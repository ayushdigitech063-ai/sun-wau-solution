import { env } from "@/config/env";

/**
 * Small fetch wrapper for backend API requests with JSON parsing and error handling.
 * @param {string} endpoint - Relative API path (e.g. "/api/admin/login") or full URL.
 * @param {RequestInit} [options] - Optional fetch configuration.
 * @returns {Promise<any>}
 */
export async function apiClient(endpoint, options = {}) {
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${env.apiUrl}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  const response = await fetch(url, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.message || data?.error || "Request failed";
    const err = new Error(message);
    err.status = response.status;
    err.errors = data?.errors || null;
    throw err;
  }

  return data;
}
