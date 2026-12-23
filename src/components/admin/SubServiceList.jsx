"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import {
  addSubServices,
  getServicesList,
  getSubServices,
} from "@/services/service.service";
import { toSlug, validateAddSubServices } from "@/validations/service";

export function SubServiceList() {
  const router = useRouter();
  const toast = useToast();
  const [subServices, setSubServices] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [servicesOptions, setServicesOptions] = useState([]);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [formSubServices, setFormSubServices] = useState([
    { name: "", slug: "", slugEdited: false },
  ]);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const openCreateModal = async () => {
    setModalOpen(true);
    setFormErrors({});
    try {
      const res = await getServicesList();
      const list = Array.isArray(res?.data) ? res.data : [];
      setServicesOptions(list);
    } catch (err) {
      toast.error(err.message || "Failed to load services.");
    }
  };

  const closeCreateModal = () => {
    setModalOpen(false);
    setSelectedServiceId("");
    setFormSubServices([{ name: "", slug: "", slugEdited: false }]);
    setFormErrors({});
  };

  const handleAddRow = () => {
    setFormSubServices((prev) => [
      ...prev,
      { name: "", slug: "", slugEdited: false },
    ]);
  };

  const handleRowChange = (index, field, value) => {
    setFormSubServices((prev) =>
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

  const handleRemoveRow = (index) => {
    setFormSubServices((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const result = validateAddSubServices({
      serviceId: selectedServiceId,
      subServices: formSubServices.map(({ name, slug }) => ({
        name,
        ...(slug.trim() ? { slug: slug.trim() } : {}),
      })),
    });

    if (!result.valid) {
      setFormErrors(result.errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);
    try {
      const res = await addSubServices(result.data.serviceId, {
        subServices: result.data.subServices,
      });
      toast.success(res?.message || "Sub-services added successfully.");
      closeCreateModal();
      fetchSubServices(1);
    } catch (err) {
      const msg = err.message || "Failed to add sub-services.";
      if (
        err.status === 401 ||
        err.status === 403 ||
        msg.toLowerCase().includes("authorized")
      ) {
        toast.error(msg);
        router.replace("/admin/login/");
        return;
      }
      if (err.status === 400 && err.errors && typeof err.errors === "object") {
        setFormErrors(err.errors);
        return;
      }
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fetchSubServices = useCallback(
    async (page = 1) => {
      setLoading(true);
      setError("");
      try {
        const res = await getSubServices(page, 10);
        setSubServices(Array.isArray(res?.data) ? res.data : []);
        if (res?.pagination) {
          setPagination(res.pagination);
        }
      } catch (err) {
        const msg = err.message || "Failed to load sub-services.";
        setError(msg);
        toast.error(msg);
        if (
          err.status === 401 ||
          err.status === 403 ||
          msg.toLowerCase().includes("authorized")
        ) {
          router.replace("/admin/login/");
        }
      } finally {
        setLoading(false);
      }
    },
    [router, toast]
  );

  useEffect(() => {
    let active = true;
    getSubServices(1, 10)
      .then((res) => {
        if (!active) return;
        setSubServices(Array.isArray(res?.data) ? res.data : []);
        if (res?.pagination) {
          setPagination(res.pagination);
        }
      })
      .catch((err) => {
        if (!active) return;
        const msg = err.message || "Failed to load sub-services.";
        setError(msg);
        toast.error(msg);
        if (
          err.status === 401 ||
          err.status === 403 ||
          msg.toLowerCase().includes("authorized")
        ) {
          router.replace("/admin/login/");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [router, toast]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-navy">All Sub Services</h2>
          <p className="text-xs text-muted-foreground">
            Total: {pagination.total}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchSubServices(pagination.page)}
            disabled={loading}
            className="rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-navy shadow-xs transition-colors hover:bg-light-blue disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
          <Button type="button" size="sm" onClick={openCreateModal}>
            <Plus className="h-4 w-4" />
            Create Sub Service
          </Button>
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted-foreground shadow-xs">
          Loading sub-services...
        </div>
      ) : subServices.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted-foreground shadow-xs">
          No sub-services found.
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border border-border bg-white shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-border bg-light-blue/60 text-xs font-bold uppercase tracking-wider text-navy">
                <tr>
                  <th className="px-5 py-3.5">Sub Service Name</th>
                  <th className="px-5 py-3.5">Parent Service</th>
                  <th className="px-5 py-3.5">Slug</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {subServices.map((item) => (
                  <tr key={item._id} className="hover:bg-background/60">
                    <td className="px-5 py-4 font-semibold text-navy">
                      {item.name}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-light-blue px-2.5 py-0.5 text-xs font-medium text-navy">
                        {item.service?.name || "—"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      /{item.slug}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          item.isActive
                            ? "bg-light-green text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-muted-foreground">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-IN", {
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
            {subServices.map((item) => (
              <div
                key={item._id}
                className="space-y-2 rounded-2xl border border-border bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-navy">{item.name}</p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      item.isActive
                        ? "bg-light-green text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <p className="text-xs font-medium text-primary">
                  {item.service?.name || "—"}
                </p>
                <p className="text-xs text-muted-foreground">/{item.slug}</p>
              </div>
            ))}
          </div>

          {pagination.totalPages > 1 ? (
            <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
              <span>
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!pagination.hasPrevPage || loading}
                  onClick={() => fetchSubServices(pagination.page - 1)}
                  className="rounded-xl border border-border bg-white px-3.5 py-1.5 font-semibold text-navy disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={!pagination.hasNextPage || loading}
                  onClick={() => fetchSubServices(pagination.page + 1)}
                  className="rounded-xl border border-border bg-white px-3.5 py-1.5 font-semibold text-navy disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          ) : null}
        </>
      )}

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-sub-service-title"
        >
          <div
            className="fixed inset-0 bg-navy-dark/60 backdrop-blur-xs"
            onClick={closeCreateModal}
            aria-hidden="true"
          />

          <form
            onSubmit={handleCreateSubmit}
            noValidate
            className="relative z-10 max-h-[90vh] w-full max-w-2xl space-y-5 overflow-y-auto rounded-3xl border border-border bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3
                id="create-sub-service-title"
                className="text-xl font-extrabold text-navy"
              >
                Create Sub Services
              </h3>
              <button
                type="button"
                onClick={closeCreateModal}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-navy hover:bg-light-blue"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="parent-service-select"
                className="text-sm font-semibold text-navy"
              >
                Select Service
              </label>
              <select
                id="parent-service-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                aria-invalid={Boolean(formErrors.serviceId)}
                className={`w-full rounded-xl border bg-background/50 px-4 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  formErrors.serviceId ? "border-red-500" : "border-border"
                }`}
              >
                <option value="">-- Choose a service --</option>
                {servicesOptions.map((srv) => (
                  <option key={srv.service._id} value={srv.service._id}>
                    {srv.service.name}
                  </option>
                ))}
              </select>
              {formErrors.serviceId ? (
                <p className="text-xs text-red-600">{formErrors.serviceId}</p>
              ) : null}
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-navy">
                  Sub Services
                </span>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-light-blue px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add sub service
                </button>
              </div>

              {formErrors.subServices ? (
                <p className="text-xs text-red-600">{formErrors.subServices}</p>
              ) : null}

              <div className="space-y-3">
                {formSubServices.map((sub, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-2.5 rounded-2xl border border-border bg-background/40 p-3 sm:flex-row sm:items-start"
                  >
                    <div className="flex-1">
                      <Input
                        id={`add-sub-name-${idx}`}
                        label="Sub Service Name"
                        type="text"
                        placeholder="e.g. Corporate"
                        value={sub.name}
                        onChange={(e) =>
                          handleRowChange(idx, "name", e.target.value)
                        }
                        error={formErrors[`subServices.${idx}.name`]}
                      />
                    </div>
                    <div className="flex-1">
                      <Input
                        id={`add-sub-slug-${idx}`}
                        label="Slug"
                        type="text"
                        placeholder="corporate"
                        value={sub.slug}
                        onChange={(e) =>
                          handleRowChange(idx, "slug", e.target.value)
                        }
                      />
                    </div>
                    {formSubServices.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(idx)}
                        aria-label="Remove sub service"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl border border-border bg-white text-muted-foreground transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:mt-6"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={closeCreateModal}
              >
                Cancel
              </Button>
              <Button type="submit" size="md" disabled={submitting}>
                {submitting ? "Creating..." : "Create Sub Services"}
              </Button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
