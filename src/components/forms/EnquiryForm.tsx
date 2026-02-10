"use client";

import { FormEvent, useState } from "react";

type EnquiryState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const initialState: EnquiryState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        setFeedback({
          type: "error",
          message: payload.message ?? "We could not submit your enquiry. Please review your details and try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        message: "Thank you. Your enquiry has been sent. Our team will contact you shortly.",
      });
      setForm(initialState);
    } catch {
      setFeedback({
        type: "error",
        message: "There was a connection issue while submitting your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="form-label md:col-span-2">
          Name
          <input
            required
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            className="input"
            autoComplete="name"
          />
        </label>

        <label className="form-label">
          Phone
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            className="input"
            autoComplete="tel"
          />
        </label>

        <label className="form-label">
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            className="input"
            autoComplete="email"
          />
        </label>

        <label className="form-label md:col-span-2">
          Message
          <textarea
            required
            rows={6}
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            className="input"
            placeholder="How can we help?"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={submitting} className="btn-primary disabled:cursor-not-allowed disabled:opacity-70">
          {submitting ? "Sending..." : "Send Enquiry"}
        </button>
      </div>

      {feedback ? (
        <p
          role="status"
          aria-live="polite"
          className={`mt-4 text-sm font-semibold ${feedback.type === "success" ? "text-emerald-700" : "text-rose-700"}`}
        >
          {feedback.message}
        </p>
      ) : null}
    </form>
  );
}
