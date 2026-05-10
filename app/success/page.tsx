import Link from "next/link";
import Stripe from "stripe";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

type SuccessPageProps = {
  searchParams: {
    session_id?: string;
  };
};

function getRequiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const sessionId = searchParams.session_id;

  if (!sessionId) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 p-6 text-center shadow-soft">
        <h1 className="text-3xl font-bold">Missing session</h1>
        <p className="mt-2 text-zinc-600">We could not find your payment session.</p>
        <Link href="/claim" className="mt-4 inline-block rounded-xl bg-black px-4 py-2 font-semibold text-white transition hover:bg-zinc-900">
          Try Again
        </Link>
      </div>
    );
  }

  const stripe = new Stripe(getRequiredEnv("STRIPE_SECRET_KEY"));
  await stripe.checkout.sessions.retrieve(sessionId);

  const supabase = getSupabaseAdminClient();
  const { data: claim } = await supabase
    .from("claims")
    .select("date, owner_name, claim_number")
    .eq("stripe_session_id", sessionId)
    .maybeSingle();

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 p-6 shadow-soft">
      <h1 className="text-3xl font-bold">Payment successful</h1>
      <p className="mt-2 text-zinc-600">Your date claim was confirmed.</p>

      {claim ? (
        <div className="mt-6 space-y-2 rounded-xl border border-zinc-200 p-4">
          <p>
            <span className="text-zinc-500">Owner:</span> {claim.owner_name}
          </p>
          <p>
            <span className="text-zinc-500">Date:</span> {claim.date}
          </p>
          <p>
            <span className="text-zinc-500">Claim number:</span> #{claim.claim_number}
          </p>
          <Link
            href={`/date/${claim.date}`}
            className="mt-2 inline-block rounded-xl bg-black px-4 py-2 font-semibold text-white transition hover:bg-zinc-900"
          >
            View Your Date
          </Link>
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-zinc-200 p-4 text-zinc-600">
          Your claim is being finalized. Please refresh this page in a few seconds.
        </div>
      )}
    </div>
  );
}