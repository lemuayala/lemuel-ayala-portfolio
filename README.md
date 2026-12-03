# Portfolio profesional — Lemuel Ayala

AI Software Engineer full stack · **.NET** · **React** · **Angular** · agentes de IA (Claude Code, Cursor, Codex)

Sitio estático hecho con **Astro** e islas de **React**: oscuro y editorial, con un solo acento, transiciones estilo iOS y el borde «Siri» en las tarjetas. Publicado en [lemuayala.com.ar](https://lemuayala.com.ar).

## Características

- **HTML listo de entrada:** Astro genera las páginas en el build; buscadores y vistas previas de redes leen todo el contenido sin esperar al JavaScript.
- **Español e inglés por rutas:** `/` (español) y `/en/`, con `hreflang`, Open Graph por idioma y sitemap que enlaza ambas versiones.
- **Contenido tipado:** proyectos, trabajos, formación y cursos en `src/content/*.json`, validados con zod. Los años de experiencia y la cantidad de países se calculan de esos datos.
- **Transiciones estilo iOS:** mismo patrón que Iron Fit, Glass UI y Forge UI. Un único `IntersectionObserver` y transiciones CSS con curva expo; títulos que aparecen palabra por palabra; franja de palabras que avanza con el scroll. Con «reducir movimiento» todo queda quieto y visible.
- **Efecto Siri y zoom de la foto:** borde cónico que gira al pasar el mouse o al enfocar con teclado, y zoom suave sobre las capturas.
- **Tema claro/oscuro:** una sola fuente de verdad (`data-theme` en `<html>`), aplicada antes del primer pintado.
- **Imágenes optimizadas:** las capturas se convierten a WebP en varios tamaños, con medidas y carga diferida.
- **Fuentes propias:** Anton, Inter y JetBrains Mono, descargadas en el build (API de fuentes de Astro).
- **Contacto:** EmailJS + reCAPTCHA v2 en una isla de React que se carga solo cuando el formulario aparece en pantalla. Sin claves, muestra el email en lugar de un formulario que no puede enviar.

## Tecnologías

- Astro 7 · `@astrojs/react` · React 19 · TypeScript 6 (`strictest`)
- Tailwind CSS 4 (`@tailwindcss/vite`)
- `astro:content` (zod) · `astro:env` · `astro:assets`
- EmailJS · react-google-recaptcha

## Estructura

```text
src/
├── content/              # projects, jobs, education, courses (.json)
├── content.config.ts     # esquemas zod de cada colección
├── i18n/                 # ui.ts (textos de la interfaz, es/en tipados) · utils.ts
├── lib/                  # content.ts (lectura y cálculos) · site.ts (datos fijos y de contacto)
├── layouts/BaseLayout.astro   # <head>: SEO, hreflang, OG, JSON-LD, fuentes, tema, GTM
├── components/
│   ├── HomePage.astro    # arma la página para un idioma
│   ├── Header.astro · Footer.astro
│   ├── sections/         # Hero, About, Experience, Projects, Contact (+ ContactForm.tsx)
│   └── ui/               # Icon, RevealWords
├── scripts/              # motion.ts (entradas y scroll) · theme.ts
├── styles/global.css     # tokens, Siri, transiciones
├── assets/previews/      # capturas de proyectos
└── pages/                # index.astro · en/index.astro · robots.txt.ts · sitemap.xml.ts

public/
├── CNAME                 # dominio lemuayala.com.ar
├── documents/lemuel-ayala-cv.pdf
├── favicons/             # íconos claro/oscuro según el tema del sistema
├── apple-touch-icon.png
└── image.png             # imagen para redes (Open Graph, 1200×630)
```

### Agregar o cambiar contenido

- **Proyecto nuevo:** sumalo a `src/content/projects.json`. Si tiene captura, poné la imagen en `src/assets/previews/` y su nombre en `preview`.
- **Trabajo nuevo:** sumalo a `src/content/jobs.json` (`start`/`end` en formato `AAAA-MM`; sin `end` es el actual).
- **Tu foto:** guardala como `src/assets/profile.jpg` (o `.png`/`.webp`) y aparece sola en «Sobre mí».
- **Textos de la interfaz:** `src/i18n/ui.ts`. Si agregás una clave en español y falta en inglés, TypeScript avisa.

## Variables de entorno

Crea un `.env` en la raíz (todas opcionales en desarrollo; sin ellas el formulario muestra el email):

```env
EMAILJS_SERVICE_ID=tu_service_id
EMAILJS_TEMPLATE_ID=tu_template_id
EMAILJS_PUBLIC_KEY=tu_public_key
RECAPTCHA_SITE_KEY=tu_site_key
# Opcional: dominio público (canonical, OG, sitemap). Por defecto https://lemuayala.com.ar
SITE_URL=https://lemuayala.com.ar
```

Se validan en el build con `astro:env` ([`astro.config.mjs`](astro.config.mjs)).

## Cómo ejecutarlo

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # astro check + build estático en dist/
pnpm preview
pnpm lint
```

## Despliegue

Cada push a **`main`** ejecuta [`.github/workflows/deploy-github-pages.yml`](.github/workflows/deploy-github-pages.yml): instala con la versión de pnpm de `packageManager`, construye y publica `dist/` en la rama `github-pages`. También se puede lanzar a mano desde **Actions → Deploy GitHub Pages → Run workflow**.

Los secretos del repositorio conservan sus nombres (`VITE_SERVICE_ID`, `VITE_TEMPLATE_ID`, `VITE_PUBLIC_KEY`, `VITE_RECAPTCHA_SITE_KEY`); el workflow los pasa a Astro con los nombres de arriba.

## Contacto

- **Email:** [lemuayala@gmail.com](mailto:lemuayala@gmail.com)
- **LinkedIn:** [linkedin.com/in/lemuayala](https://linkedin.com/in/lemuayala)
- **GitHub:** [github.com/lemuayala](https://github.com/lemuayala)

## Licencia

MIT License — Copyright (c) 2026 Lemuel Ayala
