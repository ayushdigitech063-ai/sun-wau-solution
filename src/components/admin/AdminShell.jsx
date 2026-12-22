"use client";

import { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

const summaryCards = [
  { label: "Total Services", value: "9" },
  { label: "Active Staff", value: "20+" },
  { label: "New enquiries", value: "12" },
  { label: "Published Blogs", value: "3" },
];

export function AdminShell({ children, title = "Dashboard" }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-1 flex-col">
        <AdminTopbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export function AdminDashboardOverview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-border bg-white p-5 shadow-xs"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-extrabold text-primary">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
        <h2 className="text-base font-extrabold text-navy">
          Welcome to Sunway Solution Admin
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Use the sidebar to manage services, review inquiries, and update site
          content.
        </p>
      </div>
    </div>
  );
}
