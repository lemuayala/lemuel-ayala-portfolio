---
name: portfolio-seo
description: Auditoría y cambios SEO del portfolio (Astro estático) — meta, OG, hreflang, canonical, robots y sitemap. Usar cuando pidan SEO, rich snippets o indexación.
---

# Skill: SEO del portfolio

## Contexto

- Astro genera HTML completo por idioma (`/` y `/en/`): crawlers y vistas previas leen todo sin JavaScript.
- El `<head>` está en [`src/layouts/BaseLayout.astro`](../../../src/layouts/BaseLayout.astro); título y descripción por idioma en [`src/i18n/ui.ts`](../../../src/i18n/ui.ts) (`meta`).
- URLs absolutas desde `site` en [`astro.config.mjs`](../../../astro.config.mjs).

## Qué ya está

1. `html lang` por idioma (`es-AR`, `en`), `hreflang` entre versiones y `x-default`.
2. `<title>` y `description` por idioma; los años de experiencia se calculan de los datos.
3. Open Graph y Twitter por idioma; JSON-LD `Person` con `sameAs`.
4. `robots.txt` y `sitemap.xml` como endpoints en `src/pages/`.
5. Imagen Open Graph de 1200×630 en `public/image.png` (`SITE.ogImage` en [`src/lib/site.ts`](../../../src/lib/site.ts)) y favicons claro/oscuro en `public/favicons/`.
