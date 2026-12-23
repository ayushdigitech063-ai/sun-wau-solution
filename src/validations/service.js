import { z } from "zod";

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Service name must be at least 2 characters.");

export const subServiceItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Sub-service name must be at least 2 characters."),
  slug: z.string().trim().optional(),
});

export const createServiceSchema = z.object({
  name: nameSchema,
  subServices: z.array(subServiceItemSchema).optional(),
});

export const serviceIdParamSchema = z.object({
  serviceId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid serviceId format."),
});

export const addSubServicesSchema = z.object({
  subServices: z
    .array(subServiceItemSchema)
    .min(1, "At least one sub-service is required."),
});

/**
 * Generates a URL-friendly slug from a name string.
 * @param {string} value
 * @returns {string}
 */
export function toSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-");
}

/**
 * Validates create service form input using Zod.
 * Ignores completely empty sub-service rows; flags rows with slug but no name.
 * @param {{ name: string, subServices?: Array<{ name: string, slug?: string }> }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, data?: { name: string, subServices?: Array<{ name: string, slug?: string }> } }}
 */
export function validateCreateService(input) {
  const nonEmptySubServices = (input.subServices || []).filter(
    (row) => row.name?.trim() || row.slug?.trim()
  );

  const cleaned = {
    name: input.name,
    ...(nonEmptySubServices.length ? { subServices: nonEmptySubServices } : {}),
  };

  const result = createServiceSchema.safeParse(cleaned);
  if (result.success) {
    return { valid: true, errors: {}, data: result.data };
  }

  const errors = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".");
    if (key && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return { valid: false, errors };
}

/**
 * Validates add sub-services form input using Zod.
 * @param {{ serviceId: string, subServices: Array<{ name: string, slug?: string }> }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, data?: { serviceId: string, subServices: Array<{ name: string, slug?: string }> } }}
 */
export function validateAddSubServices(input) {
  const paramResult = serviceIdParamSchema.safeParse({
    serviceId: input.serviceId || "",
  });
  const nonEmptySubServices = (input.subServices || []).filter(
    (row) => row.name?.trim() || row.slug?.trim()
  );
  const bodyResult = addSubServicesSchema.safeParse({
    subServices: nonEmptySubServices,
  });

  const errors = {};
  if (!paramResult.success) {
    errors.serviceId =
      paramResult.error.issues[0]?.message || "Please select a valid service.";
  }
  if (!bodyResult.success) {
    for (const issue of bodyResult.error.issues) {
      const key = issue.path.join(".");
      if (key && !errors[key]) {
        errors[key] = issue.message;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      serviceId: paramResult.data.serviceId,
      subServices: bodyResult.data.subServices,
    },
  };
}
