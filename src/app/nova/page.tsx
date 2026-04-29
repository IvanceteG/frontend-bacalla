"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { crearBacalla, type NovaBacalla } from "@/lib/api";

export default function NovaPage() {
  const router = useRouter();
  const [form, setForm] = useState<NovaBacalla>({
    nom: "",
    origen: "",
    tipus: "",
    descripcio: "",
  });
  const [enviant, setEnviant] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [okId, setOkId] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOkId(null);
    setEnviant(true);

    try {
      const creat = await crearBacalla(form);
      setOkId(creat.id);
      // Redirigeix al detall després d'una breu confirmació visual
      setTimeout(() => router.push(`/bacalla/${creat.id}`), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconegut");
      setEnviant(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-sm font-medium uppercase tracking-widest text-ocean-600">
          Nova entrada
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-ocean-950">
          Afegir una varietat
        </h1>
        <p className="mt-3 text-ocean-700 text-lg">
          Completa el formulari per registrar una nova varietat de bacallà al
          catàleg.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-ocean-100 shadow-card p-8 space-y-6"
      >
        <Field
          label="Nom"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          placeholder="Ex: Bacallà del Mediterrani"
          required
        />

        <Field
          label="Origen"
          name="origen"
          value={form.origen}
          onChange={handleChange}
          placeholder="Ex: Mediterrani occidental"
          required
        />

        <Field
          label="Tipus"
          name="tipus"
          value={form.tipus}
          onChange={handleChange}
          placeholder="Ex: salat, fresc, esqueixat…"
          required
          help="Forma de presentació o salaó."
        />

        <div>
          <label
            htmlFor="descripcio"
            className="block text-sm font-semibold text-ocean-900 mb-2"
          >
            Descripció <span className="text-red-500">*</span>
          </label>
          <textarea
            id="descripcio"
            name="descripcio"
            value={form.descripcio}
            onChange={handleChange}
            placeholder="Una o dues frases que descriguin la varietat…"
            required
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-ocean-200 bg-white text-ocean-950 placeholder:text-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors resize-none"
          />
        </div>

        {/* Estats */}
        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
            <strong className="font-semibold">Error:</strong> {error}
          </div>
        )}

        {okId !== null && (
          <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-800">
            ✅ Varietat creada correctament (id #{okId}). Redirigint al detall…
          </div>
        )}

        {/* Accions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            disabled={enviant || okId !== null}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ocean-900 text-white font-semibold shadow-soft hover:bg-ocean-800 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {enviant ? (
              <>
                <Spinner /> Enviant…
              </>
            ) : (
              <>Crear varietat →</>
            )}
          </button>
          <Link
            href="/bacalla"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-ocean-200 text-ocean-900 font-medium hover:bg-ocean-50 transition-colors"
          >
            Cancel·lar
          </Link>
        </div>
      </form>

      <p className="mt-6 text-xs text-ocean-600 text-center">
        Les dades es desen al backend Express en memòria — es perdran si el
        servidor es reinicia.
      </p>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  help,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  help?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-ocean-900 mb-2"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-ocean-200 bg-white text-ocean-950 placeholder:text-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors"
      />
      {help && <p className="mt-1.5 text-xs text-ocean-600">{help}</p>}
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}
