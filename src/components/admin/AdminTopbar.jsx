"use client";

import { useRouter } from "next/navigation";

/**
 * Sticky admin topbar with mobile sidebar trigger and logout action.
 * @param {{ title?: string, onMenuClick: () => void }} props
 */
export function AdminTopbar({ title = "Dashboard", onMenuClick }) {
  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_token");
    }
    router.push("/admin/login/");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white px-4 shadow-xs sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open admin menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-navy hover:bg-light-blue lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-lg font-extrabold text-navy sm:text-xl">{title}</h1>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="rounded-xl border border-border bg-light-blue px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-primary/40 hover:text-primary"
      >
        Logout
      </button>
    </header>
  );
}
