import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Texto en los dos idiomas del sitio. */
const localized = z.object({ es: z.string().min(1), en: z.string().min(1) });

/** Mes en formato AAAA-MM (las fechas se escriben por idioma con Intl al mostrarlas). */
const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Usar AAAA-MM');

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    title: localized,
    description: localized,
    status: z.enum(['completed', 'in-progress']),
    order: z.number().int(),
    technologies: z.array(z.string()).min(1),
    links: z.object({
      demo: z.url().optional(),
      repo: z.url().optional(),
    }),
    /** Rol, impacto y alcance: lo que un reclutador busca en cada proyecto. */
    highlights: z.object({ role: localized, impact: localized, scope: localized }),
    /** Archivo en src/assets/previews/ (sin captura se muestra un marcador). */
    preview: z.string().optional(),
  }),
});

const jobs = defineCollection({
  loader: file('src/content/jobs.json'),
  schema: z.object({
    company: z.string(),
    /** País del empleador (ISO 3166-1 alfa-2): alimenta el contador de países. */
    country: z.string().length(2),
    location: localized,
    role: localized,
    client: localized,
    description: localized,
    start: yearMonth,
    /** Sin fecha de fin: trabajo actual. */
    end: yearMonth.optional(),
    technologies: z.array(z.string()).min(1),
  }),
});

const education = defineCollection({
  loader: file('src/content/education.json'),
  schema: z.object({
    title: localized,
    institution: localized,
    /** Año de egreso, o de inicio si está en curso. */
    year: z.number().int().optional(),
    status: z.enum(['completed', 'in-progress']),
    order: z.number().int(),
  }),
});

const courses = defineCollection({
  loader: file('src/content/courses.json'),
  schema: z.object({
    institution: z.string(),
    names: z.array(localized).min(1),
    order: z.number().int(),
  }),
});

export const collections = { projects, jobs, education, courses };
