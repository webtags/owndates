import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { claimedDates, getClaimedDateBySlug } from "@/data/dates";

export function generateStaticParams() {
  return claimedDates.map((record) => ({ date: record.slug }));
}

export function generateMetadata({ params }: { params: { date: string } }): Metadata {
  const record = getClaimedDateBySlug(params.date);

  if (!record) {
    return {
      title: "Date Not Found | OwnDates",
      description: "Claim a date. Own the story.",
    };
  }

  const title = `${record.displayDate} - ${record.eventTitle} | OwnDates`;
  const description = `${record.eventTitle} claimed by ${record.owner}. Claim a date. Own the story.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: `/date/${record.slug}`,
      siteName: "OwnDates",
    },
  };
}

export default function DatePage({ params }: { params: { date: string } }) {
  const record = getClaimedDateBySlug(params.date);

  if (!record) {
    notFound();
  }

  return (
    <div className="grid gap-6 pb-10 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-3xl border border-zinc-200 p-6 shadow-soft sm:p-8">
        <Link href="/" className="text-sm text-zinc-600 hover:text-black">
          Back to all dates
        </Link>
        <h1 className="mt-4 text-4xl font-bold">{record.displayDate}</h1>
        <p className="mt-1 text-2xl text-zinc-700">{record.eventTitle}</p>

        <dl className="mt-6 space-y-4 text-zinc-700">
          <div>
            <dt className="text-sm text-zinc-500">Owner</dt>
            <dd className="font-medium">{record.owner}</dd>
          </div>
          <div>
            <dt className="text-sm text-zinc-500">Message</dt>
            <dd>{record.message}</dd>
          </div>
          <div>
            <dt className="text-sm text-zinc-500">Claim number</dt>
            <dd className="font-medium">#{record.claimNumber}</dd>
          </div>
        </dl>
      </section>

      <aside className="rounded-3xl border border-zinc-200 p-6 shadow-soft">
        <h2 className="text-2xl font-semibold">On this day</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-zinc-700">
          {record.onThisDay.map((event) => (
            <li key={event}>{event}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}