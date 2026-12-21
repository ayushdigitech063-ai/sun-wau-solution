/**
 * Validates contact form input fields.
 * @param {{ name: string, email: string, message: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateContactForm(input) {
  const errors = {};

  if (!input.name || !input.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.email = "A valid email address is required.";
  }

  if (!input.message || input.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
