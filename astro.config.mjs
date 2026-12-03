// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

/** Dominio público: canonical, Open Graph, hreflang y sitemap salen de acá. */
const SITE_URL = (process.env.SITE_URL || 'https://lemuayala.com.ar').replace(/\/$/, '');

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [react()],

  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    // Español en la raíz (/), inglés en /en/.
    routing: { prefixDefaultLocale: false },
  },

  // Fuentes propias: Astro las descarga en el build y las sirve desde el sitio (sin pedir a Google en cada visita).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Anton',
      cssVariable: '--font-anton',
      weights: [400],
      fallbacks: ['Impact', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [400, 500, 600],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      weights: [400, 500],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],

  // Variables públicas del formulario (EmailJS y reCAPTCHA), validadas y tipadas en el build.
  env: {
    schema: {
      EMAILJS_SERVICE_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      EMAILJS_TEMPLATE_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      EMAILJS_PUBLIC_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      RECAPTCHA_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
