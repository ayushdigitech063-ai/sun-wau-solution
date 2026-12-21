"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { validateContactForm } from "@/lib/validations";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-navy">Send Us a Message</h2>
        <p className="text-sm text-muted-foreground">
          Fill out the form below and our team will get back to you shortly.
        </p>
      </div>

      {submitted ? (
        <div
          role="status"
          className="rounded-xl border border-primary/30 bg-light-green p-4 text-sm font-medium text-primary"
        >
          Thank you for contacting Sunway Solution. We will reach out to you soon.
        </div>
      ) : null}

      <Input
        id="contact-name"
        label="Full Name"
        type="text"
        placeholder="Enter your name"
        value={form.name}
        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
        error={errors.name}
        required
      />

      <Input
        id="contact-email"
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
        error={errors.email}
        required
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Tell us about your cleaning or facility management requirements..."
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${
            errors.message ? "border-red-500" : "border-border"
          }`}
          required
        />
        {errors.message ? (
          <p className="text-xs text-red-600">{errors.message}</p>
        ) : null}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Submit Inquiry
      </Button>
    </form>
  );
}
