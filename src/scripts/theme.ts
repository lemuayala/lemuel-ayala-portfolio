/**
 * Tema claro/oscuro: una sola fuente de verdad, el atributo `data-theme` de <html>.
 * El script inline de BaseLayout lo aplica antes del primer pintado; este módulo solo maneja el botón.
 */
export type Theme = 'dark' | 'light';
export const THEME_STORAGE_KEY = 'theme';

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Sin almacenamiento (modo privado estricto): el tema vale solo para esta visita.
  }
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'light'));
  });
  // Avisa a las islas (por ejemplo el reCAPTCHA del formulario) que cambió el tema.
  window.dispatchEvent(new CustomEvent<Theme>('themechange', { detail: theme }));
}

document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
  button.setAttribute('aria-pressed', String(currentTheme() === 'light'));
  button.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
});
