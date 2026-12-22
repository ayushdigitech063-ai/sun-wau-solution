import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function AdminGate() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token) {
    redirect("/admin/dashboard/");
  }

  redirect("/admin/login/");
}

export default function AdminIndexPage() {
  return (
    <Suspense fallback={null}>
      <AdminGate />
    </Suspense>
  );
}
