"use client";

import { useState } from "react";

type FormState = {
  date: string;
  ownerName: string;
  country: string;
  message: string;
};

const initialState: FormState = {
  date: "",
  ownerName: "",
  country: "",
  message: "",
};

export function ClaimForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { url?: string; error?: string };

      if (response.status === 409) {
        throw new Error("This date is already owned.");
      }

      if (!response.ok || !payload.url) {
        throw new Error(payload.error || "Could not start payment. Please try again.");
      }

      window.location.href = payload.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start payment. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <form className="rounded-2xl border border-zinc-200 p-5 shadow-soft sm:p-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label htmlFor="date" className="mb-1 block text-sm font-medium">
            Select Date
          </label>
          <input
            id="date"
            type="date"
            required
            value={form.date}
            onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
            className="w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="nickname" className="mb-1 block text-sm font-medium">
            Your Name or Nickname
          </label>
          <input
            id="nickname"
            type="text"
            required
            placeholder="e.g. Zarto"
            value={form.ownerName}
            onChange={(event) => setForm((prev) => ({ ...prev, ownerName: event.target.value }))}
            className="w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="country" className="mb-1 block text-sm font-medium">
            Country (optional)
          </label>
          <input
            id="country"
            type="text"
            placeholder="e.g. Netherlands"
            value={form.country}
            onChange={(event) => setForm((prev) => ({ ...prev, country: event.target.value }))}
            className="w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium">
            Your Message (optional)
          </label>
          <textarea
            id="message"
            rows={4}
            maxLength={100}
            placeholder="Leave a message for this day..."
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
            className="w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 font-semibold text-white transition hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Redirecting...
          </>
        ) : (
          "Claim for €1"
        )}
      </button>
      {error ? <p className="mt-3 text-center text-sm text-red-600">{error}</p> : null}
    </form>
  );
}