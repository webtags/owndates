import type { Metadata } from "next";
import Link from "next/link";
import { getClaimStats, getHomepageClaims } from "@/lib/claims";

export const metadata: Metadata = {
  title: "OwnDates",
  description: "Claim a date. Own the story.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "OwnDates",
    description: "Claim a date. Own the story.",
    type: "website",
    url: "/",
    siteName: "OwnDates",
  },
};

export default async function HomePage() {
  const [claims, stats] = await Promise.all([getHomepageClaims(), getClaimStats()]);

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-3xl border border-zinc-200 p-6 shadow-soft sm:p-10">
        <p className="mb-4 inline-block rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700">Every date has a story.</p>
        <h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-6xl">Every date belongs to someone.</h1>
        <p className="mt-4 text-xl text-zinc-600">Claim a date. Own the story.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/claim" className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-zinc-900">
            Claim a Date
          </Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 p-4">
          <p className="text-sm text-zinc-500">Total claimed dates</p>
          <p className="mt-1 text-2xl font-semibold">{stats.totalClaimed}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 p-4">
          <p className="text-sm text-zinc-500">Latest claim</p>
          <p className="mt-1 text-2xl font-semibold">{stats.latestClaimDate ?? "-"}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 p-4">
          <p className="text-sm text-zinc-500">Countries represented</p>
          <p className="mt-1 text-2xl font-semibold">{stats.totalCountries}</p>
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-200 p-4 shadow-soft sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Recently claimed dates</h2>
        </div>
        {claims.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">No claims yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[640px] w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="px-3 py-3 font-medium">Date</th>
                  <th className="px-3 py-3 font-medium">What happened</th>
                  <th className="px-3 py-3 font-medium">Owner</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((entry) => (
                  <tr key={entry.slug} className="border-b border-zinc-100 transition hover:bg-zinc-50 last:border-none">
                    <td className="px-3 py-4 font-semibold">{entry.displayDate}</td>
                    <td className="px-3 py-4">{entry.eventTitle}</td>
                    <td className="px-3 py-4">
                      <Link href={`/date/${entry.slug}`} className="transition hover:underline">
                        {entry.owner}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}