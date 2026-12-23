import { apiClient } from "@/services/api-client";

/**
 * Submits a user contact enquiry to POST /api/enquiries/create.
 * @param {{ name: string, email: string, phone: string, message: string }} payload
 * @returns {Promise<any>}
 */
export async function createEnquiry(payload) {
  return apiClient("/api/enquiries/create", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/**
 * Fetches all enquiries from GET /api/enquiries/list (requires admin cookie).
 * @returns {Promise<{ success: boolean, data: Array<any> }>}
 */
export async function getEnquiries() {
  return apiClient("/api/enquiries/list", {
    method: "GET",
  });
}
