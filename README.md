# Frontend Bacallà

Frontend amb **Next.js 15 (App Router)** que consumeix l'API REST del
backend Express del catàleg de varietats de bacallà.

## Stack

- Next.js 15 + React 18 (App Router, Server Components per defecte)
- TypeScript
- Tailwind CSS
- `fetch` natiu (sense llibreries extra)

## Instal·lació

```bash
npm install
```

## Variables d'entorn

Crea un fitxer `.env.local` (o copia `.env.example`):

```env
NEXT_PUBLIC_API_URL=https://backend-examen-ivangarcia.onrender.com
```

En producció (Vercel), defineix `NEXT_PUBLIC_API_URL` al panell amb la URL
pública del backend (Render / Railway / Fly).

## Execució

```bash
# Desenvolupament
npm run dev          # http://localhost:3000

# Build de producció
npm run build
npm start
```

Important: el backend (`backend-bacalla-ivangarcia`) ha d'estar en marxa
abans d'arrencar el frontend per veure dades reals.

## Estructura

```
src/
├── app/
│   ├── layout.tsx              Layout global (navbar + footer)
│   ├── page.tsx                Landing
│   ├── globals.css             Estils globals + Tailwind
│   ├── bacalla/
│   │   ├── page.tsx            Llistat del catàleg
│   │   ├── loading.tsx         Skeleton de càrrega
│   │   └── [id]/
│   │       ├── page.tsx        Detall d'una varietat
│   │       └── not-found.tsx   404 personalitzat
│   └── nova/
│       └── page.tsx            Formulari de creació (Client Component)
└── lib/
    └── api.ts                  Client de l'API (tipus + funcions fetch)
```

## Rutes

| Ruta              | Descripció                                              |
|-------------------|---------------------------------------------------------|
| `/`               | Landing amb hero, fitxa destacada i CTA                 |
| `/bacalla`        | Llistat de totes les varietats (graella de targetes)    |
| `/bacalla/[id]`   | Detall d'una varietat (404 si no existeix)              |
| `/nova`           | Formulari per crear una nova varietat (POST a l'API)    |

## Endpoints de l'API consumits

| Mètode | Endpoint              | Pàgina que el consumeix    |
|--------|-----------------------|----------------------------|
| GET    | `/api/bacalla`        | `/`, `/bacalla`            |
| GET    | `/api/bacalla/:id`    | `/bacalla/[id]`            |
| POST   | `/api/bacalla`        | `/nova`                    |

## Desplegament a Vercel

1. Puja el repo a GitHub.
2. Importa el projecte a Vercel.
3. Defineix la variable d'entorn `NEXT_PUBLIC_API_URL` amb la URL pública
   del backend.
4. Al backend, afegeix l'URL del frontend de Vercel a `FRONTEND_URL`
   perquè el CORS la permeti.

## IA i Agent Skills

- **Entorn**: Claude (claude.ai) amb accés al sistema de fitxers local.
- **Skills consultades**: cap skill externa instal·lada per a aquest
  exercici. El frontend s'ha generat seguint el patró de la S13
  (App Router, Server Components per al llistat/detall, Client Component
  per al formulari) i les convencions de Next.js 15.
