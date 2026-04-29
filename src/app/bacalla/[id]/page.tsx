import Link from "next/link";
import { notFound } from "next/navigation";
import { getBacalla } from "@/lib/api";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const b = await getBacalla(id).catch(() => null);
  return {
    title: b ? `${b.nom} · Bacallà` : "Varietat no trobada · Bacallà",
  };
}

export default async function BacallaDetailPage({ params }: Props) {
  const { id } = await params;
  const bacalla = await getBacalla(id);

  if (!bacalla) notFound();

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-ocean-600 mb-8">
        <Link href="/" className="hover:text-ocean-900 transition-colors">
          Inici
        </Link>
        <span>/</span>
        <Link href="/bacalla" className="hover:text-ocean-900 transition-colors">
          Catàleg
        </Link>
        <span>/</span>
        <span className="text-ocean-900 font-medium truncate">{bacalla.nom}</span>
      </nav>

      {/* Hero del detall */}
      <article className="bg-white rounded-3xl border border-ocean-100 shadow-soft overflow-hidden animate-fade-up">
        <div className="relative h-48 sm:h-64 bg-gradient-to-br from-ocean-900 via-ocean-700 to-ocean-500 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/20 rounded-full blur-3xl" />
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-ocean-300/40 rounded-full blur-3xl" />
          </div>
          <div className="relative h-full flex items-end justify-between p-8 sm:p-10">
            <div>
              <span className="text-xs font-mono text-white/80 bg-black/20 backdrop-blur-sm px-2.5 py-1 rounded">
                Varietat #{String(bacalla.id).padStart(2, "0")}
              </span>
              <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-white leading-tight max-w-3xl">
                {bacalla.nom}
              </h1>
            </div>
            <span className="text-5xl sm:text-6xl drop-shadow-lg">🐟</span>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          {/* Descripció */}
          <p className="text-lg sm:text-xl text-ocean-800 leading-relaxed font-serif">
            {bacalla.descripcio}
          </p>

          {/* Fitxa tècnica */}
          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            <DataCard label="Origen" value={bacalla.origen} icon="🗺️" />
            {bacalla.temporada && (
              <DataCard label="Temporada" value={bacalla.temporada} icon="📅" />
            )}
            {bacalla.textura && (
              <DataCard label="Textura" value={bacalla.textura} icon="🌊" />
            )}
            {bacalla.tipus && (
              <DataCard label="Tipus" value={bacalla.tipus} icon="🏷️" />
            )}
          </div>
        </div>
      </article>

      {/* Tornar */}
      <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-between">
        <Link
          href="/bacalla"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-ocean-200 text-ocean-900 font-medium hover:bg-ocean-50 transition-colors"
        >
          <span aria-hidden>←</span> Tornar al catàleg
        </Link>
        <Link
          href="/nova"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ocean-900 text-white font-medium hover:bg-ocean-800 transition-colors"
        >
          + Afegir una varietat
        </Link>
      </div>
    </div>
  );
}

function DataCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="bg-ocean-50/50 border border-ocean-100 rounded-xl p-5 flex items-center gap-4">
      <div className="text-2xl">{icon}</div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-ocean-600 font-semibold">
          {label}
        </div>
        <div className="mt-1 font-semibold text-ocean-950 truncate">{value}</div>
      </div>
    </div>
  );
}
