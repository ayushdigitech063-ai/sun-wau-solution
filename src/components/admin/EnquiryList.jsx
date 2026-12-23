"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/ToastProvider";
import { getEnquiries } from "@/services/enquiry.service";

export function EnquiryList() {
  const router = useRouter();
  const toast = useToast();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getEnquiries();
      setEnquiries(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      const msg = err.message || "Failed to load enquiries.";
      setError(msg);
      toast.error(msg);
      if (msg.toLowerCase().includes("authorized")) {
        router.replace("/admin/login/");
      }
    } finally {
      setLoading(false);
    }
  }, [router, toast]);

  useEffect(() => {
    let active = true;
    getEnquiries()
      .then((res) => {
        if (active) {
          setEnquiries(Array.isArray(res?.data) ? res.data : []);
        }
      })
      .catch((err) => {
        if (!active) return;
        const msg = err.message || "Failed to load enquiries.";
        setError(msg);
        toast.error(msg);
        if (msg.toLowerCase().includes("authorized")) {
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
          <h2 className="text-lg font-extrabold text-navy">All Enquiries</h2>
          <p className="text-xs text-muted-foreground">
            Total: {enquiries.length}
          </p>
        </div>
        <button
          type="button"
          onClick={fetchEnquiries}
          disabled={loading}
          className="rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-navy shadow-xs transition-colors hover:bg-light-blue disabled:opacity-50"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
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
          Loading enquiries...
        </div>
      ) : enquiries.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted-foreground shadow-xs">
          No enquiries found.
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border border-border bg-white shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-border bg-light-blue/60 text-xs font-bold uppercase tracking-wider text-navy">
                <tr>
                  <th className="px-5 py-3.5">Name</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Phone</th>
                  <th className="px-5 py-3.5">Message</th>
                  <th className="px-5 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-background/60">
                    <td className="px-5 py-4 font-semibold text-navy">
                      {item.name}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      <a
                        href={`mailto:${item.email}`}
                        className="hover:text-primary"
                      >
                        {item.email}
                      </a>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      <a
                        href={`tel:${String(item.phone || "").replace(/\s+/g, "")}`}
                        className="hover:text-primary"
                      >
                        {item.phone}
                      </a>
                    </td>
                    <td className="max-w-xs px-5 py-4 text-foreground">
                      <p className="line-clamp-2">{item.message}</p>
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
            {enquiries.map((item) => (
              <div
                key={item._id}
                className="space-y-2 rounded-2xl border border-border bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-navy">{item.name}</p>
                  <span className="text-xs text-muted-foreground">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "-"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{item.email}</p>
                <p className="text-xs font-medium text-primary">{item.phone}</p>
                <p className="text-sm text-foreground">{item.message}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
