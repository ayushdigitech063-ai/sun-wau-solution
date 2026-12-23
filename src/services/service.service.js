import { apiClient } from "@/services/api-client";

/**
 * Creates a new service via POST /api/services/create (requires admin cookie).
 * @param {{ name: string, subServices?: Array<{ name: string, slug?: string }> }} payload
 * @returns {Promise<any>}
 */
export async function createService(payload) {
  return apiClient("/api/services/create", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/**
 * Fetches all admin services with their sub-services from GET /api/admin/services/.
 * @returns {Promise<{ success: boolean, data: Array<{ service: object, subServices: Array<object> }> }>}
 */
export async function getAdminServices() {
  return apiClient("/api/admin/services/list", {
    method: "GET",
  });
}

/**
 * Fetches paginated sub-services from GET /api/admin/services/sub-services/list.
 * @param {number} [page=1]
 * @param {number} [limit=10]
 * @returns {Promise<{ success: boolean, data: Array<object>, pagination: object }>}
 */
export async function getSubServices(page = 1, limit = 10) {
  return apiClient(
    `/api/admin/services/sub-services/list?page=${page}&limit=${limit}`,
    {
      method: "GET",
    }
  );
}

/**
 * Fetches services list for dropdown from GET /api/services/list.
 * @returns {Promise<{ success: boolean, data: Array<object> }>}
 */
export async function getServicesList() {
  return apiClient("/api/admin/services/list", {
    method: "GET",
  });
}

/**
 * Adds sub-services to an existing service via POST /api/services/:serviceId/sub-services/create.
 * @param {string} serviceId
 * @param {{ subServices: Array<{ name: string, slug?: string }> }} payload
 * @returns {Promise<any>}
 */
export async function addSubServices(serviceId, payload) {
  return apiClient(`/api/admin/services/${serviceId}/sub-services/create`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
