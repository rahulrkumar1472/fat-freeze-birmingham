"use client";

import { FormEvent, useMemo, useState } from "react";
import { bookingAreas } from "@/data/business";

type BookingFormState = {
  fullName: string;
  phone: string;
  email: string;
  preferredArea: string;
  preferredDateTime: string;
  message: string;
};

const initialState: BookingFormState = {
  fullName: "",
  phone: "",
  email: "",
  preferredArea: "",
  preferredDateTime: "",
  message: "",
};

export function BookingForm() {
  const [form, setForm] = useState<BookingFormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const minDateTime = useMemo(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        setFeedback({
          type: "error",
          message: payload.message ?? "We could not submit your request. Please review your details and try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        message: "Thank you. Your booking request has been sent. Our team will contact you to confirm your consultation.",
      });
      setForm(initialState);
    } catch {
      setFeedback({
        type: "error",
        message: "There was a connection issue while submitting your form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="form-label">
          Full name
          <input
            required
            value={form.fullName}
            onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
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

        <label className="form-label">
          Preferred area
          <select
            required
            value={form.preferredArea}
            onChange={(event) => setForm((current) => ({ ...current, preferredArea: event.target.value }))}
            className="input"
          >
            <option value="">Select area</option>
            {bookingAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <label className="form-label md:col-span-2">
          Preferred date and time
          <input
            required
            type="datetime-local"
            min={minDateTime}
            value={form.preferredDateTime}
            onChange={(event) => setForm((current) => ({ ...current, preferredDateTime: event.target.value }))}
            className="input"
          />
        </label>

        <label className="form-label md:col-span-2">
          Message
          <textarea
            rows={5}
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            className="input"
            placeholder="Tell us your goals or preferred call time"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={submitting} className="btn-primary disabled:cursor-not-allowed disabled:opacity-70">
          {submitting ? "Submitting..." : "Book Consultation"}
        </button>
        <p className="text-xs text-slate-500">A consultation is required before treatment recommendations are made.</p>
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
