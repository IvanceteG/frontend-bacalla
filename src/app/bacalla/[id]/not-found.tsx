import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="text-6xl mb-6">🪝</div>
      <h1 className="font-serif text-4xl font-bold text-ocean-950">
        Varietat no trobada
      </h1>
      <p className="mt-4 text-ocean-700 text-lg">
        Sembla que aquesta varietat de bacallà s'ha escapolit de la xarxa.
        Comprova l'identificador o torna al catàleg.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/bacalla"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ocean-900 text-white font-medium hover:bg-ocean-800 transition-colors"
        >
          Veure el catàleg
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-ocean-200 text-ocean-900 font-medium hover:bg-ocean-50 transition-colors"
        >
          Anar a inici
        </Link>
      </div>
    </div>
  );
}
