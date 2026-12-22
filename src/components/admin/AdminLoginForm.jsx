"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { loginAdmin } from "@/services/admin.service";
import { validateAdminLogin } from "@/validations/admin-login";

export function AdminLoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = validateAdminLogin(form);

    if (!result.valid) {
      setErrors(result.errors);
      setStatus("");
      setApiError("");
      return;
    }

    setErrors({});
    setApiError("");
    setStatus("");
    setLoading(true);

    try {
      const data = await loginAdmin(form);
      if (data?.token && typeof window !== "undefined") {
        localStorage.setItem("admin_token", data.token);
      }
      setStatus(data?.message || "Login successful.");
      router.replace("/admin/dashboard/");
    } catch (err) {
      setApiError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-md space-y-6 rounded-3xl border border-border bg-white p-8 shadow-xl sm:p-10"
    >
      <div className="flex flex-col items-center space-y-3 text-center">
        <Image
          src="/images/sunway-logo.jpg"
          alt="Sunway Solution"
          width={160}
          height={64}
          priority
          className="h-14 w-auto object-contain"
        />
        <span className="inline-block rounded-full bg-light-green px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          Admin Portal
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy">
          Sign In to Dashboard
        </h1>
        <p className="text-xs text-muted-foreground">
          Enter your administrator credentials to continue.
        </p>
      </div>

      {apiError ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-600"
        >
          {apiError}
        </div>
      ) : null}

      {status ? (
        <div
          role="status"
          className="rounded-xl border border-primary/30 bg-light-green p-3.5 text-xs font-medium text-primary"
        >
          {status}
        </div>
      ) : null}

      <div className="space-y-4">
        <Input
          id="admin-email"
          label="Email Address"
          type="email"
          placeholder="admin@sunwaysolution.in"
          value={form.email}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, email: e.target.value }))
          }
          error={errors.email}
          required
        />

        <Input
          id="admin-password"
          label="Password"
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, password: e.target.value }))
          }
          error={errors.password}
          required
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? "Signing In..." : "Sign In"}
        <ArrowRightIcon className="h-4 w-4" />
      </Button>

      <div className="border-t border-border pt-4 text-center">
        <Link
          href="/"
          className="text-xs font-semibold text-navy hover:text-primary hover:underline"
        >
          ← Back to Website
        </Link>
      </div>
    </form>
  );
}
