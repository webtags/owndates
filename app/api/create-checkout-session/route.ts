import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

type CheckoutPayload = {
  date: string;
  ownerName: string;
  country?: string;
  message?: string;
};

function getRequiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutPayload;
    const date = body.date?.trim();
    const ownerName = body.ownerName?.trim();
    const country = body.country?.trim() || "";
    const message = body.message?.trim() || "";

    if (!date || !ownerName) {
      return NextResponse.json({ error: "Date and nickname are required." }, { status: 400 });
    }

    const supabase = getSupabaseAdminClient();
    const { data: existing } = await supabase.from("claims").select("id").eq("date", date).maybeSingle();
    if (existing) {
      return NextResponse.json({ error: "This date is already owned." }, { status: 409 });
    }

    const stripe = new Stripe(getRequiredEnv("STRIPE_SECRET_KEY"));
    const siteUrl = getRequiredEnv("SITE_URL");

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: 100,
            product_data: {
              name: "OwnDates Claim",
            },
          },
        },
      ],
      metadata: {
        date,
        owner_name: ownerName,
        country,
        message,
      },
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/claim`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("create-checkout-session error", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}