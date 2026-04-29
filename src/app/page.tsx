import Link from "next/link";
import { getBacallans } from "@/lib/api";

export default async function HomePage() {
  let total = 0;
  try {
    const data = await getBacallans();
    total = data.length;
  } catch {
    total = 0;
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 animate-fade-up">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-100 text-ocean-800 text-xs font-medium tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-ocean-500 animate-pulse" />
                Catàleg actiu · {total} varietats
              </span>

              <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-ocean-950">
                L'art del{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">bacallà</span>
                  <span className="absolute inset-x-0 bottom-2 h-3 bg-sand-200 -z-0 rounded" />
                </span>
                ,
                <br />
                de la mar a la taula.
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-ocean-800/80 max-w-2xl leading-relaxed">
                Un catàleg de varietats de bacallà — del{" "}
                <strong className="text-ocean-900">Skrei noruec</strong> a
                l'<strong className="text-ocean-900">Atlàntic clàssic</strong>—
                amb el seu origen, temporada i textura. Pensat per a cuiners,
                pescaters i curiosos del mar.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/bacalla"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ocean-900 text-white font-medium shadow-soft hover:bg-ocean-800 transition-all hover:-translate-y-0.5"
                >
                  Explorar el catàleg
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/nova"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ocean-900 font-medium border border-ocean-200 hover:bg-ocean-50 transition-colors"
                >
                  Afegir una varietat
                </Link>
              </div>
            </div>

            {/* Carta decorativa al costat */}
            <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: "120ms" }}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-ocean-200/40 to-sand-200/40 rounded-3xl blur-2xl" />
                <div className="relative bg-white rounded-3xl shadow-soft border border-ocean-100 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-xs uppercase tracking-widest text-ocean-600 font-semibold">
                      Fitxa del dia
                    </div>
                    <span className="text-2xl">🌊</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-ocean-950">
                    Skrei
                  </h3>
                  <p className="text-sm text-ocean-700 mt-1">
                    Bacallà migrador noruec
                  </p>

                  <div className="mt-6 space-y-3 text-sm">
                    <Fact label="Origen" value="Noruega" />
                    <Fact label="Temporada" value="Gener – Abril" />
                    <Fact label="Textura" value="Molt ferma" />
                  </div>

                  <p className="mt-6 text-sm text-ocean-800/80 leading-relaxed border-t border-ocean-100 pt-4">
                    Considerat el bacallà de més qualitat, només es pesca uns
                    mesos a l'any quan migra cap a les costes de Lofoten.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Onada decorativa */}
        <div className="wave-divider h-12" />
      </section>

      {/* CARACTERÍSTIQUES */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ocean-950">
            Per què aquest catàleg?
          </h2>
          <p className="mt-4 text-ocean-700 text-lg">
            Tres motius per fer servir aquesta eina si treballes amb peix —
            o simplement t'agrada cuinar-lo bé.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Feature
            icon="🗺️"
            title="Origen identificat"
            text="Cada varietat té el seu mar — Atlàntic, Pacífic, Noruega, Islàndia, Fèroe — perquè sàpigues d'on ve el que cuines."
          />
          <Feature
            icon="📅"
            title="Temporada al dia"
            text="No tot el bacallà és igual de bo tot l'any. El catàleg t'indica quan és el millor moment per a cada varietat."
          />
          <Feature
            icon="🍴"
            title="Textura i ús"
            text="Ferma, suau, densa… Cada textura demana una recepta diferent. Hi trobaràs la pista per encertar el plat."
          />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ocean-900 to-ocean-700 text-white p-10 sm:p-14">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-ocean-500/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-sand-200/20 rounded-full blur-3xl" />

          <div className="relative max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Comença a explorar les varietats
            </h2>
            <p className="mt-3 text-ocean-100 text-lg">
              {total} fitxes esperant. Cada una amb el seu origen, la seva
              temporada i el seu caràcter.
            </p>
            <Link
              href="/bacalla"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ocean-900 font-semibold hover:bg-sand-100 transition-colors"
            >
              Veure el catàleg
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ocean-600 font-medium">{label}</span>
      <span className="text-ocean-950 font-semibold">{value}</span>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-7 shadow-card border border-ocean-100 hover:border-ocean-300 hover:-translate-y-1 transition-all">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="font-serif text-xl font-bold text-ocean-950">{title}</h3>
      <p className="mt-2 text-ocean-700 leading-relaxed">{text}</p>
    </div>
  );
}
