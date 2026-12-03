---
name: portfolio-deploy
description: Despliegue del portfolio en GitHub Pages con dominio propio. Usar cuando hablen de publicar el portfolio, rutas rotas o assets 404.
---

# Skill: despliegue del portfolio

## Cómo se publica

- Cada push a `main` corre [`.github/workflows/deploy-github-pages.yml`](../../../.github/workflows/deploy-github-pages.yml): `pnpm install`, `pnpm build` (incluye `astro check`) y publica `dist/` en la rama `github-pages`.
- Dominio propio `lemuayala.com.ar` por [`public/CNAME`](../../../public/CNAME), así que el sitio vive en la raíz (sin `base`).
- pnpm toma la versión de `packageManager` en `package.json`.

## Variables

- `SITE_URL` (opcional): dominio público para canonical, OG, hreflang y sitemap. Por defecto `https://lemuayala.com.ar`.
- `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `RECAPTCHA_SITE_KEY`: el workflow las toma de los secretos `VITE_*` del repo.

## Problemas típicos

- Formulario que muestra solo el email en producción: faltan secretos de EmailJS o reCAPTCHA en el repo.
- OG o canonical con otro dominio: revisar la variable `VITE_PUBLIC_SITE_URL` del repo (se pasa como `SITE_URL`).
