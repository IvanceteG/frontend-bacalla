import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bacallà · Catàleg de varietats",
  description:
    "Catàleg de varietats de bacallà — origen, temporada i textura. Frontend Next.js connectat a l'API Express.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ca">
      <body className="font-sans antialiased text-ocean-950">
        <Navbar />
        <main className="min-h-[calc(100vh-160px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-ocean-100">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🐟</span>
          <span className="font-serif text-xl font-semibold tracking-tight text-ocean-900 group-hover:text-ocean-700 transition-colors">
            Bacallà
          </span>
        </Link>

        <ul className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          <NavLink href="/">Inici</NavLink>
          <NavLink href="/bacalla">Catàleg</NavLink>
          <NavLink href="/nova">
            <span className="hidden sm:inline">Nova varietat</span>
            <span className="sm:hidden">Nova</span>
          </NavLink>
        </ul>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="px-3 py-2 rounded-lg text-ocean-800 hover:text-ocean-950 hover:bg-ocean-50 transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ocean-100 bg-white/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-ocean-700">
        <p>© {new Date().getFullYear()} Bacallà · Catàleg de varietats</p>
        <p className="text-ocean-600">
          Frontend Next.js · API Express
        </p>
      </div>
    </footer>
  );
}
