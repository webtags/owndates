import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

function getRequiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export async function POST(request: Request) {
  const stripe = new Stripe(getRequiredEnv("STRIPE_SECRET_KEY"));
  const webhookSecret = getRequiredEnv("STRIPE_WEBHOOK_SECRET");
  const signature = headers().get("stripe-signature");

  if (!signature) {
    return new NextResponse("Missing stripe-signature header", { status: 400 });
  }

  const rawBody = await request.text();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    console.error("Stripe webhook signature verification failed", error);
    return new NextResponse("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const metadata = session.metadata ?? {};
    const date = metadata.date?.trim();
    const ownerName = metadata.owner_name?.trim();
    const country = metadata.country?.trim() || null;
    const message = metadata.message?.trim() || null;

    if (!date || !ownerName || !session.id) {
      return new NextResponse("Missing checkout metadata", { status: 400 });
    }

    const supabase = getSupabaseAdminClient();

    const { data: bySession } = await supabase
      .from("claims")
      .select("id")
      .eq("stripe_session_id", session.id)
      .maybeSingle();

    if (bySession) {
      return NextResponse.json({ received: true, duplicateEvent: true });
    }

    const { data: existingByDate } = await supabase.from("claims").select("id").eq("date", date).maybeSingle();

    if (existingByDate) {
      return NextResponse.json({ received: true, alreadyClaimed: true });
    }

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const { data: lastClaim } = await supabase
        .from("claims")
        .select("claim_number")
        .order("claim_number", { ascending: false })
        .limit(1)
        .maybeSingle();

      const nextClaimNumber = (lastClaim?.claim_number ?? 0) + 1;

      const { error: insertError } = await supabase.from("claims").insert({
        date,
        owner_name: ownerName,
        country,
        message,
        claim_number: nextClaimNumber,
        stripe_session_id: session.id,
      });

      if (!insertError) {
        return NextResponse.json({ received: true });
      }

      if (insertError.code === "23505") {
        const { data: duplicateBySession } = await supabase
          .from("claims")
          .select("id")
          .eq("stripe_session_id", session.id)
          .maybeSingle();
        if (duplicateBySession) {
          return NextResponse.json({ received: true, duplicateEvent: true });
        }
        continue;
      }

      console.error("Failed to insert claim", insertError);
      return new NextResponse("Insert failed", { status: 500 });
    }

    return new NextResponse("Insert retry limit reached", { status: 500 });
  }

  return NextResponse.json({ received: true });
}