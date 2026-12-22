import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Admin Login",
  description: "Administrator login for Sunway Solution.",
};

export default function AdminLoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-dark px-4 py-16">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-navy/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full justify-center">
        <AdminLoginForm />
      </div>
    </main>
  );
}
