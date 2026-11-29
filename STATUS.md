# STATUS — App Salud Mental · 2do Parcial

Respaldo de progreso (2026-11-29). Si la sesión se corta, retomar desde "Pendiente".

## Hecho
- Kit de estudio (docs/) + 9 audios MP3 en `public/Audios_Explicados/`.
- Repo GitHub: https://github.com/MauWebs/salud-mental-parcial-2 (branch `main`).
- App React 19 + Vite 6 + Polaris 13 + Tailwind v4 creada en `src/`:
  Home con 4 cards (Audios, Resúmenes, Multiple Choice, Repaso rápido), back button Polaris, header negro.
- `vercel.json` con rewrite SPA y cache de audios/fuentes.

- `npm install` OK (`.npmrc` con `legacy-peer-deps=true`: Polaris 13 pide React 18, igual que en Propiendo).
- `npm run build` OK (tsc + vite, 9 audios y fuente copiados a `dist/`).
- Push a `main` hecho (commit `30d9138`).

## Pendiente
1. Revisión visual en el celu tras el deploy (botones Polaris vs preflight de Tailwind).
2. Vercel (la CLI no tiene sesión iniciada, hay que hacerlo desde el dashboard): https://vercel.com/mauwebs-projects → Add New → Project → Import `MauWebs/salud-mental-parcial-2`
   - Framework: Vite · Root: `./` · Build: `npm run build` · Output: `dist`
   - Deploy y anotar la URL `.vercel.app` aquí.

## URL producción
- (pendiente)
