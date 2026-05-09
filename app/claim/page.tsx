import Link from "next/link";
import { ClaimForm } from "@/components/claim-form";

export default function ClaimPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-10">
      <Link href="/" className="text-sm text-zinc-600 hover:text-black">
        Back
      </Link>
      <h1 className="text-4xl font-bold">Claim a Date</h1>
      <p className="text-zinc-600">Choose a date and make it yours forever.</p>
      <ClaimForm />
    </div>
  );
}
