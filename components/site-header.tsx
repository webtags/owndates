import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between rounded-2xl border border-zinc-200 px-4 py-3 sm:px-6">
      <Link href="/" className="text-2xl font-bold tracking-tight">
        OwnDates
      </Link>
      <nav className="flex items-center gap-6 text-sm text-zinc-700">
        <Link href="/" className="hidden sm:block hover:text-black">
          Explore Dates
        </Link>
        <Link
          href="/claim"
          className="rounded-xl bg-black px-4 py-2 font-semibold text-white transition hover:bg-zinc-900"
        >
          Claim a Date
        </Link>
      </nav>
    </header>
  );
}
