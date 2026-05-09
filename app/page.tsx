import type { Metadata } from "next";
import Link from "next/link";
import { claimedDates } from "@/data/dates";

export const metadata: Metadata = {
  title: "OwnDates",
  description: "Claim a date. Own the story.",
  openGraph: {
    title: "OwnDates",
    description: "Claim a date. Own the story.",
    type: "website",
    url: "/",
    siteName: "OwnDates",
  },
};

export default function HomePage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-3xl border border-zinc-200 p-6 shadow-soft sm:p-10">
        <p className="mb-4 inline-block rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700">
          Every date has a story.
        </p>
        <h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-6xl">
          Every date belongs to someone.
        </h1>
        <p className="mt-4 text-xl text-zinc-600">Claim a date. Own the story.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/claim"
            className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-zinc-900"
          >
            Claim a Date
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-200 p-4 shadow-soft sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Recently claimed dates</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500">
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium">What happened</th>
                <th className="px-3 py-3 font-medium">Owner</th>
              </tr>
            </thead>
            <tbody>
              {claimedDates.map((entry) => (
                <tr key={entry.slug} className="border-b border-zinc-100 last:border-none">
                  <td className="px-3 py-4 font-semibold">{entry.displayDate}</td>
                  <td className="px-3 py-4">{entry.eventTitle}</td>
                  <td className="px-3 py-4">
                    <Link href={`/date/${entry.slug}`} className="hover:underline">
                      {entry.owner}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}