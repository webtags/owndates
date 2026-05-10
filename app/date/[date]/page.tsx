import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { claimedDates } from "@/data/dates";
import { getClaimByDate } from "@/lib/claims";

export function generateStaticParams() {
  return claimedDates.map((record) => ({ date: record.slug }));
}

export async function generateMetadata({ params }: { params: { date: string } }): Promise<Metadata> {
  const claim = await getClaimByDate(params.date);

  if (!claim) {
    return {
      title: "Date Not Found | OwnDates",
      description: "Claim a date. Own the story.",
      alternates: { canonical: `/date/${params.date}` },
    };
  }

  const title = `${claim.displayDate} - ${claim.eventTitle} | OwnDates`;
  const description = `${claim.eventTitle} claimed by ${claim.owner}. Claim a date. Own the story.`;

  return {
    title,
    description,
    alternates: { canonical: `/date/${params.date}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/date/${params.date}`,
      siteName: "OwnDates",
    },
  };
}

export default async function DatePage({ params }: { params: { date: string } }) {
  const claim = await getClaimByDate(params.date);

  if (!claim) {
    notFound();
  }

  return (
    <div className="grid gap-6 pb-10 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-3xl border border-zinc-200 p-6 shadow-soft sm:p-8">
        <Link href="/" className="text-sm text-zinc-600 transition hover:text-black">
          Back to all dates
        </Link>
        <h1 className="mt-4 text-4xl font-bold">{claim.displayDate}</h1>
        <p className="mt-1 text-2xl text-zinc-700">{claim.eventTitle}</p>

        <dl className="mt-6 space-y-4 text-zinc-700">
          <div>
            <dt className="text-sm text-zinc-500">Owner</dt>
            <dd className="font-medium">{claim.owner}</dd>
          </div>
          {claim.country ? (
            <div>
              <dt className="text-sm text-zinc-500">Country</dt>
              <dd>{claim.country}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-sm text-zinc-500">Message</dt>
            <dd>{claim.message || "No message provided."}</dd>
          </div>
          <div>
            <dt className="text-sm text-zinc-500">Claim number</dt>
            <dd className="font-medium">#{claim.claimNumber}</dd>
          </div>
        </dl>
      </section>

      <aside className="rounded-3xl border border-zinc-200 p-6 shadow-soft">
        <h2 className="text-2xl font-semibold">On this day</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-zinc-700">
          {claim.onThisDay.map((event) => (
            <li key={event}>{event}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}