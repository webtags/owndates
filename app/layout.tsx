import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "OwnDates",
  description: "Claim a date. Own the story.",
  metadataBase: new URL("https://owndates.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <SiteHeader />
          <main className="mt-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
