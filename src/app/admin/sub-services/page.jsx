import { AdminShell } from "@/components/admin/AdminShell";
import { SubServiceList } from "@/components/admin/SubServiceList";

export const metadata = {
  title: "Sub Services | Admin",
  description: "View all sub-services in Sunway Solution.",
};

export default function AdminSubServicesPage() {
  return (
    <AdminShell title="Sub Services">
      <SubServiceList />
    </AdminShell>
  );
}
