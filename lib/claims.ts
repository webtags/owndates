import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { claimedDates, type ClaimedDate } from "@/data/dates";

export type DbClaim = {
  date: string;
  owner_name: string;
  message: string | null;
  country: string | null;
  claim_number: number;
  stripe_session_id: string | null;
  created_at: string;
};

export type ClaimView = {
  slug: string;
  displayDate: string;
  eventTitle: string;
  owner: string;
  message: string;
  claimNumber: number;
  country: string | null;
  createdAt: string;
  onThisDay: string[];
};

function fallbackToClaimView(f: ClaimedDate): ClaimView {
  return {
    slug: f.slug,
    displayDate: f.displayDate,
    eventTitle: f.eventTitle,
    owner: f.owner,
    message: f.message,
    claimNumber: f.claimNumber,
    country: null,
    createdAt: f.claimedAt,
    onThisDay: f.onThisDay,
  };
}

export async function getClaimByDate(date: string): Promise<ClaimView | null> {
  const fallback = claimedDates.find((d) => d.slug === date) ?? null;

  try {
    const supabase = getSupabaseAdminClient();
    const { data } = await supabase
      .from("claims")
      .select("date, owner_name, message, country, claim_number, stripe_session_id, created_at")
      .eq("date", date)
      .maybeSingle();

    if (!data) {
      return fallback ? fallbackToClaimView(fallback) : null;
    }

    return {
      slug: data.date,
      displayDate: fallback?.displayDate ?? data.date,
      eventTitle: fallback?.eventTitle ?? "Claimed Date",
      owner: data.owner_name,
      message: data.message ?? fallback?.message ?? "",
      claimNumber: data.claim_number,
      country: data.country,
      createdAt: data.created_at,
      onThisDay: fallback?.onThisDay ?? ["This date has been claimed on OwnDates."],
    };
  } catch {
    return fallback ? fallbackToClaimView(fallback) : null;
  }
}

export async function getHomepageClaims(): Promise<ClaimView[]> {
  try {
    const supabase = getSupabaseAdminClient();
    const { data } = await supabase
      .from("claims")
      .select("date, owner_name, message, country, claim_number, stripe_session_id, created_at")
      .order("created_at", { ascending: false })
      .limit(20);

    if (!data || data.length === 0) {
      return claimedDates.map(fallbackToClaimView);
    }

    return data.map((row) => {
      const fallback = claimedDates.find((d) => d.slug === row.date) ?? null;
      return {
        slug: row.date,
        displayDate: fallback?.displayDate ?? row.date,
        eventTitle: fallback?.eventTitle ?? "Claimed Date",
        owner: row.owner_name,
        message: row.message ?? fallback?.message ?? "",
        claimNumber: row.claim_number,
        country: row.country,
        createdAt: row.created_at,
        onThisDay: fallback?.onThisDay ?? ["This date has been claimed on OwnDates."],
      };
    });
  } catch {
    return claimedDates.map(fallbackToClaimView);
  }
}

export async function getClaimStats() {
  try {
    const supabase = getSupabaseAdminClient();
    const [{ count: totalClaimed }, { data: latest }, { data: countries }] = await Promise.all([
      supabase.from("claims").select("id", { count: "exact", head: true }),
      supabase.from("claims").select("date, created_at").order("created_at", { ascending: false }).limit(1).maybeSingle(),
      supabase.from("claims").select("country").not("country", "is", null),
    ]);

    const countrySet = new Set((countries ?? []).map((row) => (row.country ?? "").trim()).filter(Boolean));

    return {
      totalClaimed: totalClaimed ?? claimedDates.length,
      latestClaimDate: latest?.date ?? claimedDates[0]?.slug ?? null,
      totalCountries: countrySet.size,
    };
  } catch {
    return {
      totalClaimed: claimedDates.length,
      latestClaimDate: claimedDates[0]?.slug ?? null,
      totalCountries: 0,
    };
  }
}