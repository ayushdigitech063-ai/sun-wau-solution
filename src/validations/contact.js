import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  email: z.string().trim().email("A valid email address is required."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,15}$/, "A valid phone number is required."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters."),
});

/**
 * Validates contact form input fields using Zod.
 * @param {{ name: string, email: string, message: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateContactForm(input) {
  const result = contactFormSchema.safeParse(input);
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
