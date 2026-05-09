"use client";

import Link from "next/link";
import { useState } from "react";

export function ClaimForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-zinc-200 p-6 text-center shadow-soft">
        <h2 className="text-2xl font-semibold">Claim submitted</h2>
        <p className="mt-2 text-zinc-600">Your date was claimed successfully.</p>
        <p className="mt-3 text-sm text-zinc-500">
          TODO: Replace fake confirmation with Stripe checkout + Supabase persistence.
        </p>
        <Link
          href="/date/1776-07-04"
          className="mt-4 inline-block rounded-xl bg-black px-4 py-2 font-semibold text-white hover:bg-zinc-900"
        >
          View Demo Claimed Date
        </Link>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border border-zinc-200 p-5 shadow-soft sm:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        // TODO: Create Stripe Checkout Session and redirect user before confirmation.
        // TODO: Save the claim in Supabase only after successful Stripe payment webhook.
        setSubmitted(true);
      }}
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="date" className="mb-1 block text-sm font-medium">
            Select Date
          </label>
          <input id="date" type="date" required className="w-full rounded-xl border border-zinc-300 px-3 py-2" />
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
            className="w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium">
            Your Message
          </label>
          <textarea
            id="message"
            rows={4}
            maxLength={100}
            placeholder="Leave a message for this day..."
            className="w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </div>
      </div>

      <button type="submit" className="mt-6 w-full rounded-xl bg-black px-4 py-3 font-semibold text-white hover:bg-zinc-900">
        Claim for €1
      </button>
      <p className="mt-3 text-center text-sm text-zinc-500">TODO: Secure payment powered by Stripe.</p>
    </form>
  );
}