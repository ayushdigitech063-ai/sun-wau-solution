import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiryList } from "@/components/admin/EnquiryList";

export const metadata = {
  title: "Enquiries | Admin",
  description: "View and manage customer enquiries.",
};

export default function AdminEnquiriesPage() {
  return (
    <AdminShell title="Enquiries">
      <EnquiryList />
    </AdminShell>
  );
}
