"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import { createService, getAdminServices } from "@/services/service.service";
import { toSlug, validateCreateService } from "@/validations/service";

export function AdminServicesView() {
  const router = useRouter();
  const toast = useToast();
  const triggerRef = useRef(null);
  const nameInputRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [status, setStatus] = useState("active");
  const [subServices, setSubServices] = useState([]);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState([]);
  const [listLoading, setListLoading] = useState(true);

  const fetchServices = useCallback(async () => {
    setListLoading(true);
    try {
      const res = await getAdminServices();
      setServices(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      const msg = err.message || "Failed to load services.";
      toast.error(msg);
      if (err.status === 401 || err.status === 403 || msg.toLowerCase().includes("authorized")) {
        router.replace("/admin/login/");
      }
    } finally {
      setListLoading(false);
    }
  }, [router, toast]);

  useEffect(() => {
    let active = true;
    getAdminServices()
      .then((res) => {
        if (active) setServices(Array.isArray(res?.data) ? res.data : []);
      })
      .catch((err) => {
        if (!active) return;
        const msg = err.message || "Failed to load services.";
        toast.error(msg);
        if (err.status === 401 || err.status === 403 || msg.toLowerCase().includes("authorized")) {
          router.replace("/admin/login/");
        }
      })
      .finally(() => {
        if (active) setListLoading(false);
      });
    return () => {
      active = false;
    };
  }, [router, toast]);

  const hasUnsavedInput =
    Boolean(name.trim()) ||
    Boolean(slug.trim()) ||
    subServices.some((s) => s.name.trim() || s.slug.trim());

  const resetForm = () => {
    setName("");
    setSlug("");
    setSlugEdited(false);
    setStatus("active");
    setSubServices([]);
    setErrors({});
    setGeneralError("");
  };

  const closeModal = () => {
    setOpen(false);
    resetForm();
    setTimeout(() => triggerRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (!open) return;
    setTimeout(() => nameInputRef.current?.focus(), 0);

    const onKeyDown = (e) => {
      if (e.key === "Escape" && !hasUnsavedInput) {
        setOpen(false);
        resetForm();
        setTimeout(() => triggerRef.current?.focus(), 0);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, hasUnsavedInput]);

  const handleNameChange = (value) => {
    setName(value);
    if (!slugEdited) {
      setSlug(toSlug(value));
    }
  };

  const handleAddSubService = () => {
    setSubServices((prev) => [...prev, { name: "", slug: "", slugEdited: false }]);
  };

  const handleSubServiceChange = (index, field, value) => {
    setSubServices((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;
        if (field === "name") {
          return {
            ...item,
            name: value,
            slug: item.slugEdited ? item.slug : toSlug(value),
          };
        }
        return { ...item, slug: value, slugEdited: true };
      })
    );
  };

  const handleRemoveSubService = (index) => {
    setSubServices((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const result = validateCreateService({
      name,
      subServices: subServices.map(({ name: sName, slug: sSlug }) => ({
        name: sName,
        ...(sSlug.trim() ? { slug: sSlug.trim() } : {}),
      })),
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setGeneralError("");
    setLoading(true);

    try {
      const res = await createService(result.data);
      toast.success(res?.message || "Service created successfully.");
      closeModal();
      fetchServices();
    } catch (err) {
      const msg = err.message || "Failed to create service.";
      if (err.status === 401 || err.status === 403 || msg.toLowerCase().includes("authorized")) {
        toast.error(msg);
        router.replace("/admin/login/");
        return;
      }
      if (err.status === 400 && err.errors && typeof err.errors === "object") {
        setErrors(err.errors);
        return;
      }
      if (err.status === 409) {
        setErrors({ name: msg });
        return;
      }
      setGeneralError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white p-6 shadow-xs">
        <div>
          <h2 className="text-lg font-extrabold text-navy">Services</h2>
          <p className="text-xs text-muted-foreground">
            Manage primary services and optional sub-services.
          </p>
        </div>

        <Button
          ref={triggerRef}
          type="button"
          size="md"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Create Service
        </Button>
      </div>

      {listLoading ? (
        <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted-foreground shadow-xs">
          Loading services...
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted-foreground shadow-xs">
          No services found.
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border border-border bg-white shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-border bg-light-blue/60 text-xs font-bold uppercase tracking-wider text-navy">
                <tr>
                  <th className="px-5 py-3.5">Service Name</th>
                  <th className="px-5 py-3.5">Slug</th>
                  <th className="px-5 py-3.5">Sub Services</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {services.map(({ service, subServices: subs }) => (
                  <tr key={service._id} className="hover:bg-background/60">
                    <td className="px-5 py-4 font-semibold text-navy">
                      {service.name}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      /{service.slug}
                    </td>
                    <td className="px-5 py-4">
                      {subs?.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {subs.map((sub) => (
                            <span
                              key={sub._id}
                              className="rounded-full bg-light-blue px-2.5 py-0.5 text-xs font-medium text-navy"
                            >
                              {sub.name}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          service.isActive
                            ? "bg-light-green text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-muted-foreground">
                      {service.createdAt
                        ? new Date(service.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {services.map(({ service, subServices: subs }) => (
              <div
                key={service._id}
                className="space-y-2 rounded-2xl border border-border bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-navy">{service.name}</p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      service.isActive
                        ? "bg-light-green text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {service.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">/{service.slug}</p>
                {subs?.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {subs.map((sub) => (
                      <span
                        key={sub._id}
                        className="rounded-full bg-light-blue px-2.5 py-0.5 text-xs font-medium text-navy"
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </>
      )}

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-service-title"
        >
          <div
            className="fixed inset-0 bg-navy-dark/60 backdrop-blur-xs"
            onClick={() => {
              if (!hasUnsavedInput) closeModal();
            }}
            aria-hidden="true"
          />

          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative z-10 max-h-[90vh] w-full max-w-2xl space-y-5 overflow-y-auto rounded-3xl border border-border bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3
                id="create-service-title"
                className="text-xl font-extrabold text-navy"
              >
                Create Service
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-navy hover:bg-light-blue"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {generalError ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700"
              >
                {generalError}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="service-name"
                  className="text-sm font-semibold text-navy"
                >
                  Service Name
                </label>
                <input
                  ref={nameInputRef}
                  id="service-name"
                  type="text"
                  placeholder="e.g. Housekeeping"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "service-name-error" : undefined}
                  className={`w-full rounded-xl border bg-background/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.name ? "border-red-500" : "border-border"
                  }`}
                  required
                />
                {errors.name ? (
                  <p id="service-name-error" className="text-xs text-red-600">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <Input
                id="service-slug"
                label="Slug"
                type="text"
                placeholder="housekeeping"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(toSlug(e.target.value));
                }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="service-status"
                className="text-sm font-semibold text-navy"
              >
                Status
              </label>
              <select
                id="service-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-48"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-navy">
                  Sub Services{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (Optional)
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleAddSubService}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-light-blue px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add sub service
                </button>
              </div>

              {subServices.length > 0 ? (
                <div className="space-y-3">
                  {subServices.map((sub, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col gap-2.5 rounded-2xl border border-border bg-background/40 p-3 sm:flex-row sm:items-start"
                    >
                      <div className="flex-1">
                        <Input
                          id={`sub-service-name-${idx}`}
                          label="Sub Service Name"
                          type="text"
                          placeholder="e.g. Corporate"
                          value={sub.name}
                          onChange={(e) =>
                            handleSubServiceChange(idx, "name", e.target.value)
                          }
                          aria-invalid={Boolean(
                            errors[`subServices.${idx}.name`]
                          )}
                          error={errors[`subServices.${idx}.name`]}
                        />
                      </div>
                      <div className="flex-1">
                        <Input
                          id={`sub-service-slug-${idx}`}
                          label="Slug"
                          type="text"
                          placeholder="corporate"
                          value={sub.slug}
                          onChange={(e) =>
                            handleSubServiceChange(idx, "slug", e.target.value)
                          }
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSubService(idx)}
                        aria-label="Remove sub service"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl border border-border bg-white text-muted-foreground transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:mt-6"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={closeModal}
              >
                Cancel
              </Button>
              <Button type="submit" size="md" disabled={loading}>
                {loading ? "Creating..." : "Create Service"}
              </Button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
