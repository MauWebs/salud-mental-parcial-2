# STATUS — App Salud Mental · 2do Parcial

Respaldo de progreso (2026-11-29). Si la sesión se corta, retomar desde "Pendiente".

## Hecho
- Kit de estudio (docs/) + 9 audios MP3 en `public/Audios_Explicados/`.
- Repo GitHub: https://github.com/MauWebs/salud-mental-parcial-2 (branch `main`).
- App React 19 + Vite 6 + Polaris 13 + Tailwind v4 creada en `src/`:
  Home con 4 cards (Audios, Resúmenes, Multiple Choice, Repaso rápido), back button Polaris, header negro.
- `vercel.json` con rewrite SPA y cache de audios/fuentes.

## Pendiente (en orden)
1. `npm install`
2. `npm run build` sin errores (verificar `dist/Audios_Explicados/` y `dist/fonts/`).
3. `npm run preview` y revisar visualmente (botones Polaris vs Tailwind preflight).
4. `git add -A; git commit -m "feat: react polaris study app"; git push origin main`
5. Vercel: https://vercel.com/mauwebs-projects → Add New → Project → Import `MauWebs/salud-mental-parcial-2`
   - Framework: Vite · Root: `./` · Build: `npm run build` · Output: `dist`
   - Deploy y anotar la URL `.vercel.app` aquí.

## URL producción
- (pendiente)
