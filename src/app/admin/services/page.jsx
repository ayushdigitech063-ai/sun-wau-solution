import { AdminShell } from "@/components/admin/AdminShell";
import { AdminServicesView } from "@/components/admin/CreateServiceForm";

export const metadata = {
  title: "Services | Admin",
  description: "Create and manage Sunway Solution services.",
};

export default function AdminServicesPage() {
  return (
    <AdminShell title="Services">
      <AdminServicesView />
    </AdminShell>
  );
}
