import type { Metadata } from "next";
import Link from "next/link";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Drift",
  description: "Policy-change detection and impact briefing for California renters"
};

const navItems = [
  { href: "/", label: "Change Feed" },
  { href: "/profile", label: "Profile" },
  { href: "/chat", label: "Chat" },
  { href: "/system", label: "System View" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto min-h-screen max-w-6xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
          <header className="mb-8 rounded-xl border bg-card/90 p-4 backdrop-blur">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Drift</h1>
                <p className="text-sm text-muted-foreground">
                  Watch policy updates, detect meaningful changes, personalize impact.
                </p>
              </div>
              <nav className="flex flex-wrap gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-md border bg-background px-3 py-2 text-sm font-medium hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
