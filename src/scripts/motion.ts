/**
 * Movimiento del sitio, mismo patrón que Iron Fit, Glass UI y Forge UI:
 * - Entradas: UN IntersectionObserver compartido pone `data-shown` una sola vez en `.reveal` y `.reveal-words`;
 *   las transiciones son CSS (src/styles/global.css), así corren en el compositor sin requestAnimationFrame.
 * - Escenas con scroll: `[data-scroll-scene]` recibe `--p` (0 → 1) y el CSS lo convierte en movimiento.
 *   Un solo listener de scroll y un rAF para todas las escenas; las que están fuera de pantalla no se tocan.
 * Con «reducir movimiento» todo queda visible y quieto.
 */

const REVEAL_SELECTOR = '.reveal, .reveal-words';

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function markShown(el: Element) {
  el.setAttribute('data-shown', '');
}

function initReveals() {
  const all = [...document.querySelectorAll(REVEAL_SELECTOR)];
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    all.forEach(markShown);
    return;
  }
  // `data-reveal-onload` (el nombre del inicio): anima al cargar. Dos frames para que el navegador pinte el estado
  // inicial antes de la transición.
  const onLoad = all.filter((el) => el.hasAttribute('data-reveal-onload'));
  requestAnimationFrame(() => requestAnimationFrame(() => onLoad.forEach(markShown)));
  const targets = all.filter((el) => !el.hasAttribute('data-reveal-onload'));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Lo que ya quedó arriba (por ejemplo al entrar con un ancla) se muestra al toque, sin animar.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        observer.unobserve(entry.target);
        markShown(entry.target);
      }
    },
    // Margen superior enorme: todo lo que esté por encima de la pantalla cuenta como visto.
    { rootMargin: '1000000px 0px -10% 0px', threshold: 0 },
  );
  targets.forEach((el) => observer.observe(el));
}

type SceneMode = 'hero' | 'through';

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function sceneProgress(mode: SceneMode, rect: DOMRect, viewportHeight: number): number {
  if (mode === 'hero') return clamp01(window.scrollY / Math.max(1, viewportHeight * 0.9));
  return clamp01((viewportHeight - rect.top) / (viewportHeight + rect.height));
}

function initScrollScenes() {
  const scenes = [...document.querySelectorAll<HTMLElement>('[data-scroll-scene]')];
  if (scenes.length === 0 || reducedMotion()) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    // Primero se leen todas las medidas, después se escribe: evita forzar el layout varias veces.
    const reads = scenes.map((el) => ({ el, rect: el.getBoundingClientRect() }));
    for (const { el, rect } of reads) {
      if (rect.bottom < 0 || rect.top > vh) continue;
      const mode = (el.dataset.scrollScene as SceneMode) || 'through';
      el.style.setProperty('--p', sceneProgress(mode, rect, vh).toFixed(4));
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}

initReveals();
initScrollScenes();
