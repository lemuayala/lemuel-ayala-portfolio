# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/).

## [Unreleased]

## [3.0.0] — 2026-12-03

Rediseño completo y migración a Astro.

### Cambiado

- **Stack:** de React + Vite (SPA) a Astro 7 con islas de React. El HTML sale armado en el build.
- **Diseño:** estilo editorial oscuro con grilla de 3 columnas, tipografía display condensada y un solo acento lima. Se conservan el borde Siri y el zoom sobre las capturas.
- **Perfil:** AI Software Engineer, con un bloque sobre el uso de Claude Code, Cursor y Codex en el flujo de trabajo.
- **Idiomas:** rutas `/` y `/en/` con `hreflang`, en lugar de cambiar el idioma en el navegador.
- **Contenido:** proyectos, trabajos, formación y cursos como colecciones tipadas con zod, separadas de los textos de la interfaz.
- **Textos:** voseo en todo el español, mayúsculas solo al inicio, nombres técnicos corregidos (jQuery, PrimeNG, .NET 5) y traducciones al inglés revisadas.

### Añadido

- Transiciones estilo iOS con el patrón de Iron Fit, Glass UI y Forge UI: un observador compartido, curva expo y títulos palabra por palabra.
- Formación y cursos en la sección de trayectoria.
- Fuentes e imágenes optimizadas en el build (WebP con medidas y carga diferida).

### Corregido

- Descarga del CV: el archivo se llamaba `CV..pdf` y el enlace apuntaba a `CV.pdf`. Ahora es `lemuel-ayala-cv.pdf`.
- «Reducir movimiento»: la regla CSS anterior era inválida y el navegador la descartaba.
- Cambio de tema desde el celular: había dos copias del estado y el menú móvil solo tocaba `body`.
- Formulario: ya no aparece un botón que salteaba el reCAPTCHA cuando faltaban las claves; ahora tiene etiquetas visibles.
- Textos en español dentro de la versión en inglés, estado distinto entre idiomas y enlaces de demo equivocados.
- Años de experiencia distintos según la sección: ahora se calculan desde el primer trabajo.

### Eliminado

- framer-motion, i18next, react-i18next, lucide-react, react-icons, react-hot-toast y gh-pages.
- Pantalla de carga, cursor personalizado, editor de código simulado y componentes sin uso.

---

## [2.1.0] — 2026-04-29

Mejoras de UX, contenido y herramientas de desarrollo.

### Añadido

- Footer con tagline i18n («Desarrollado con ♥ por lemuayala con React y Tailwind CSS»).
- Proyecto **Glass UI** en datos i18n: repo [lemuayala/glass-ui](https://github.com/lemuayala/glass-ui), demo en Vercel, preview `glass-ui.png`.
- Meta SEO ampliadas (descripción, Open Graph, Twitter Card, JSON-LD opcional vía build).
- `robots.txt` y `sitemap.xml` generados en `dist/` durante el build (URL canónica vía `VITE_PUBLIC_SITE_URL`).

### Cambiado

- Pantalla de carga: texto `<HelloWorld />` en color sólido por tema; fade-out antes de mostrar la app; fondo raíz `html` alineado con tema claro para evitar flash negro.
- Contenedor principal sin `opacity-0` tras el splash (evita hueco visual).
- Editor «Conóceme en código»: soporte visual para **modo claro** (tokens, header, barra de estado).
- Cursor **lumos**: visible en modo claro; hover sobre enlaces/botones alineado entre temas.
- **Proyectos**: mockup navegador con variantes light/dark; anillo Siri por encima del chrome del mockup; zoom en hover solo cuando hay imagen de preview; variante skeleton con hover más luminoso sin zoom.
- **Nav**: logo solo texto `lemuayala.tech` (sin avatar «LA»).
- **Contacto**: tonos más apagados en iconos y badges de enlaces.
- **Locales**: título del proyecto Glass UI; enlaces repo/demo; stack Next.js 15.

### Corregido

- reCAPTCHA: montaje seguro sin `sitekey` vacío; widget fuera del bloque con `opacity:0` del reveal.
- Parpadeo inicial al cargar (tema + transición splash).

### Repositorio

- Commits convencionales en español (`fix`, `feat`, `style`, `chore`) sin ámbito entre paréntesis.
