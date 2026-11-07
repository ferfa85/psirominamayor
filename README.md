<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/829f66a9-5d85-434d-8dd2-80e957d833c7

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Contenidos (sin CMS: archivos tipados y versionados)

Todo el texto editable vive en `src/content/` y `src/data.ts`; agregar un ítem no requiere tocar componentes.

| Archivo | Qué administra |
|---|---|
| `content/maternity.ts` | Servicios de Maternidad y Crianza (una entrada = una página `/maternidad-y-crianza/<slug>`) y copy de la landing |
| `content/workshops.ts` | Talleres y estados (`proximamente`, `inscripcion-abierta`, `cupos-completos`, `finalizado`) |
| `content/articles.ts` | Artículos; solo se publican con `status: 'publicado'` (hoy ninguno: requieren revisión de Romina) |
| `content/formation.ts` | Formación continua; cambiar `status` al acreditarse |
| `content/contactReasons.ts` | Motivos del formulario y mensajes de WhatsApp |
| `content/institutional.ts` | Página de instituciones y profesionales |
| `content/professionals.ts` | Profesionales futuros (vacío; solo se muestran con `authorized: true`) |
| `data.ts` | Servicios clínicos y FAQ (categoría `maternidad` incluida) |
| `routes.ts` | Rutas, metadatos SEO y breadcrumbs; el prerender genera un HTML por ruta + `404.html` + sitemap |

Comandos: `npm run build` (build + prerender), `npm run verify` (rutas, SEO, enlaces y privacidad sobre `dist/`), `npm run lint` (tipos).
Analítica: opcional y desactivada salvo que se defina `VITE_ANALYTICS_ID`; requiere consentimiento y no envía datos personales.
