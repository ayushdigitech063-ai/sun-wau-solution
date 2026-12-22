import {
  AdminDashboardOverview,
  AdminShell,
} from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin Dashboard",
  description: "Sunway Solution administration dashboard.",
};

export default function AdminDashboardPage() {
  return (
    <AdminShell title="Dashboard">
      <AdminDashboardOverview />
    </AdminShell>
  );
}
