import Link from "next/link";
import { getBacallans, type Bacalla } from "@/lib/api";

export const metadata = {
  title: "Catàleg · Bacallà",
  description: "Totes les varietats de bacallà disponibles al catàleg.",
};

export default async function BacallaListPage() {
  let varietats: Bacalla[] = [];
  let error: string | null = null;

  try {
    varietats = await getBacallans();
  } catch (e) {
    error = e instanceof Error ? e.message : "Error desconegut";
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Capçalera */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-ocean-600">
            Catàleg
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-ocean-950">
            Varietats de bacallà
          </h1>
          <p className="mt-3 text-ocean-700 text-lg max-w-2xl">
            {varietats.length > 0
              ? `${varietats.length} varietats catalogades, ordenades per identificador.`
              : "Catàleg de varietats de bacallà."}
          </p>
        </div>

        <Link
          href="/nova"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ocean-900 text-white font-medium shadow-soft hover:bg-ocean-800 transition-colors self-start sm:self-auto"
        >
          + Afegir varietat
        </Link>
      </div>

      {/* Estats */}
      {error && <ErrorState message={error} />}
      {!error && varietats.length === 0 && <EmptyState />}

      {/* Graella */}
      {!error && varietats.length > 0 && (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {varietats.map((b, i) => (
            <li
              key={b.id}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <BacallaCard bacalla={b} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function BacallaCard({ bacalla }: { bacalla: Bacalla }) {
  return (
    <Link
      href={`/bacalla/${bacalla.id}`}
      className="group block h-full bg-white rounded-2xl border border-ocean-100 shadow-card overflow-hidden hover:border-ocean-300 hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
    >
      {/* Capçalera amb gradient */}
      <div className="relative h-32 bg-gradient-to-br from-ocean-700 via-ocean-600 to-ocean-500 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl" />
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-ocean-300/40 rounded-full blur-2xl" />
        </div>
        <div className="relative h-full flex items-end justify-between p-5">
          <span className="text-xs font-mono text-white/80 bg-black/20 backdrop-blur-sm px-2 py-1 rounded">
            #{String(bacalla.id).padStart(2, "0")}
          </span>
          <span className="text-3xl group-hover:scale-110 transition-transform">
            🐟
          </span>
        </div>
      </div>

      <div className="p-6">
        <h2 className="font-serif text-xl font-bold text-ocean-950 group-hover:text-ocean-700 transition-colors leading-tight">
          {bacalla.nom}
        </h2>

        <div className="mt-3 flex flex-wrap gap-2">
          <Tag>{bacalla.origen}</Tag>
          {bacalla.textura && <Tag variant="sand">{bacalla.textura}</Tag>}
          {bacalla.tipus && <Tag variant="sand">{bacalla.tipus}</Tag>}
        </div>

        <p className="mt-4 text-sm text-ocean-700 leading-relaxed line-clamp-3">
          {bacalla.descripcio}
        </p>

        <div className="mt-5 pt-4 border-t border-ocean-100 flex items-center justify-between text-sm">
          {bacalla.temporada ? (
            <span className="text-ocean-600">📅 {bacalla.temporada}</span>
          ) : (
            <span />
          )}
          <span className="text-ocean-700 font-medium group-hover:text-ocean-900 group-hover:translate-x-0.5 transition-all">
            Veure detall →
          </span>
        </div>
      </div>
    </Link>
  );
}

function Tag({
  children,
  variant = "ocean",
}: {
  children: React.ReactNode;
  variant?: "ocean" | "sand";
}) {
  const styles =
    variant === "sand"
      ? "bg-sand-100 text-ocean-800 border-sand-200"
      : "bg-ocean-50 text-ocean-800 border-ocean-100";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${styles}`}
    >
      {children}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-ocean-200">
      <div className="text-5xl mb-4">🎣</div>
      <h2 className="font-serif text-2xl font-bold text-ocean-950">
        Encara no hi ha varietats
      </h2>
      <p className="mt-2 text-ocean-700">Sigues el primer a afegir-ne una.</p>
      <Link
        href="/nova"
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ocean-900 text-white font-medium hover:bg-ocean-800 transition-colors"
      >
        Afegir la primera varietat
      </Link>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
      <div className="text-4xl mb-3">⚠️</div>
      <h2 className="font-serif text-xl font-bold text-red-900">
        No s'ha pogut carregar el catàleg
      </h2>
      <p className="mt-2 text-red-700 text-sm">{message}</p>
      <p className="mt-4 text-sm text-red-600">
        Comprova que el backend Express estigui en marxa a l'URL configurada
        amb <code className="bg-red-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_API_URL</code>.
      </p>
    </div>
  );
}
