import { apiClient } from "@/services/api-client";

/**
 * Authenticates an admin user against POST /api/admin/login.
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<any>}
 */
export async function loginAdmin(credentials) {
  return apiClient("/api/admin/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

/**
 * Logs out the current admin user via POST /api/admin/logout.
 * @returns {Promise<any>}
 */
export async function logoutAdmin() {
  return apiClient("/api/admin/logout", {
    method: "POST",
  });
}
