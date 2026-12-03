import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALE_META, type Locale } from '@/i18n/utils';

export type Localized = { es: string; en: string };
export type Project = CollectionEntry<'projects'>;
export type Job = CollectionEntry<'jobs'>;

export const t = (value: Localized, locale: Locale): string => value[locale];

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort(byOrder);
}

/** Trabajos del más reciente al primero. */
export async function getJobs(): Promise<Job[]> {
  return (await getCollection('jobs')).sort((a, b) => b.data.start.localeCompare(a.data.start));
}

export async function getEducation() {
  return (await getCollection('education')).sort(byOrder);
}

export async function getCourses() {
  return (await getCollection('courses')).sort(byOrder);
}

/** «oct 2018» / «Oct 2018», según el idioma. */
export function formatMonth(yearMonth: string, locale: Locale): string {
  const [year, month] = yearMonth.split('-').map(Number) as [number, number];
  return new Intl.DateTimeFormat(LOCALE_META[locale].intl, { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(year, month - 1, 1)))
    .replace('.', '');
}

/** Años completos desde el primer trabajo hasta la fecha del build: un solo número para todo el sitio. */
export function yearsOfExperience(jobs: Job[], now = new Date()): number {
  const first = jobs.map((job) => job.data.start).sort()[0];
  if (!first) return 0;
  const [year, month] = first.split('-').map(Number) as [number, number];
  const months = (now.getUTCFullYear() - year) * 12 + (now.getUTCMonth() + 1 - month);
  return Math.floor(months / 12);
}

export function countriesWorkedIn(jobs: Job[]): number {
  return new Set(jobs.map((job) => job.data.country)).size;
}
