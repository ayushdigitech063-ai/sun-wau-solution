"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { useToast } from "@/components/ui/ToastProvider";
import { createEnquiry } from "@/services/enquiry.service";
import { validateContactForm } from "@/validations/contact";

export function ContactForm() {
  const toast = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(false);
    setLoading(true);

    try {
      const data = await createEnquiry(form);
      const msg =
        data?.message ||
        "Thank you for contacting Sunway Solution. We will reach out to you soon.";
      setSubmitted(true);
      toast.success(msg);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast.error(err.message || "Unable to submit enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-border bg-white p-6 shadow-md sm:p-10"
    >
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-light-green px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          Get In Touch
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Send Us a Message
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Fill out the form below and our team will get back to you shortly.
        </p>
      </div>

      {submitted ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-light-green p-4 text-sm font-medium text-primary"
        >
          <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0" />
          <span>
            Thank you for contacting Sunway Solution. We will reach out to you
            soon.
          </span>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="contact-name"
          label="Full Name"
          type="text"
          placeholder="Enter your name"
          value={form.name}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, name: e.target.value }))
          }
          error={errors.name}
          required
        />

        <Input
          id="contact-email"
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, email: e.target.value }))
          }
          error={errors.email}
          required
        />
      </div>

      <Input
        id="contact-phone"
        label="Phone Number"
        type="tel"
        placeholder="+91 98765 43210"
        value={form.phone}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, phone: e.target.value }))
        }
        error={errors.phone}
        required
      />

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-sm font-semibold text-navy"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us about your cleaning or facility management requirements..."
          value={form.message}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, message: e.target.value }))
          }
          className={`w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 ${
            errors.message ? "border-red-500" : "border-border"
          }`}
          required
        />
        {errors.message ? (
          <p className="text-xs text-red-600">{errors.message}</p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit Inquiry"}
        <ArrowRightIcon className="h-4 w-4" />
      </Button>
    </form>
  );
}
