import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().trim().email("A valid email address is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

/**
 * Validates admin login form input using Zod.
 * @param {{ email: string, password: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateAdminLogin(input) {
  const result = adminLoginSchema.safeParse(input);
  if (result.success) {
    return { valid: true, errors: {} };
  }

  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return { valid: false, errors };
}
