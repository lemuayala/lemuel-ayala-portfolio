import { ui, type UiDictionary } from './ui';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

/** Datos de cada idioma para <html lang>, Open Graph y formatos de fecha. */
export const LOCALE_META: Record<Locale, { htmlLang: string; ogLocale: string; intl: string }> = {
  es: { htmlLang: 'es-AR', ogLocale: 'es_AR', intl: 'es-AR' },
  en: { htmlLang: 'en', ogLocale: 'en_US', intl: 'en-US' },
};

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function getDictionary(locale: Locale): UiDictionary {
  return ui[locale];
}

/** Completa marcadores `{clave}` en un texto. */
export function format(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** Ruta de la página de inicio en un idioma (español en la raíz). */
export function homePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}
