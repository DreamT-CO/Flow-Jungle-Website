"use client";

import { useState } from "react";
import { toast } from "sonner";

type BookingFormState = {
  name: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
};

const emptyForm: BookingFormState = {
  name: "",
  email: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  message: "",
};

export default function BookingForm() {
  const [form, setForm] = useState<BookingFormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const update =
    (field: keyof BookingFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "Request failed." }));
        throw new Error(error || "Request failed.");
      }
      toast.success("Thank you. We'll be in touch shortly.");
      setForm(emptyForm);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="caption-text text-muted-foreground block mb-3">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={update("name")}
            required
            maxLength={100}
            className="w-full bg-transparent border-b border-border pb-3 body-text focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        <div>
          <label className="caption-text text-muted-foreground block mb-3">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            required
            maxLength={255}
            className="w-full bg-transparent border-b border-border pb-3 body-text focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <label className="caption-text text-muted-foreground block mb-3">Check In</label>
          <input
            type="date"
            value={form.checkIn}
            onChange={update("checkIn")}
            required
            className="w-full bg-transparent border-b border-border pb-3 body-text focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        <div>
          <label className="caption-text text-muted-foreground block mb-3">Check Out</label>
          <input
            type="date"
            value={form.checkOut}
            onChange={update("checkOut")}
            required
            className="w-full bg-transparent border-b border-border pb-3 body-text focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        <div>
          <label className="caption-text text-muted-foreground block mb-3">Guests</label>
          <select
            value={form.guests}
            onChange={update("guests")}
            className="w-full bg-transparent border-b border-border pb-3 body-text focus:outline-none focus:border-foreground transition-colors"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="caption-text text-muted-foreground block mb-3">Message (optional)</label>
        <textarea
          value={form.message}
          onChange={update("message")}
          maxLength={1000}
          rows={4}
          className="w-full bg-transparent border-b border-border pb-3 body-text focus:outline-none focus:border-foreground transition-colors resize-none"
        />
      </div>

      <div className="text-center pt-4">
        <button
          type="submit"
          disabled={submitting}
          className="caption-text bg-foreground text-background px-16 py-4 hover:bg-foreground/90 transition-colors duration-300 disabled:opacity-50"
        >
          {submitting ? "Sending..." : "Request Booking"}
        </button>
      </div>
    </form>
  );
}
