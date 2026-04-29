// Client de l'API. Coherent amb el backend Express.
// Endpoints:
//   GET  /api/bacalla
//   GET  /api/bacalla/:id
//   POST /api/bacalla   (cos: { nom, origen, tipus, descripcio })

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://backend-examen-ivangarcia.onrender.com";

/** Llistat de totes les varietats. */
export async function getBacallans() {
  const res = await fetch(`${API_URL}/api/bacalla`, { cache: "no-store" });
  if (!res.ok) throw new Error("No s'han pogut carregar les varietats de bacallà");
  return res.json();
}

/** Detall d'una varietat per id. Retorna null si és 404. */
export async function getBacalla(id) {
  const res = await fetch(`${API_URL}/api/bacalla/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error carregant la varietat");
  return res.json();
}

/** Crea una varietat nova (s'executa al navegador). */
export async function crearBacalla(dades) {
  const res = await fetch(`${API_URL}/api/bacalla`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dades),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "No s'ha pogut crear la varietat");
  }

  return res.json();
}

export { API_URL };
