/**
 * Motion helpers shared by the animated components.
 * Every animation is skipped when the visitor turned on "reduce motion"
 * in their system settings.
 */

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** fast at the start, gentle at the end */
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** How often the landing's charts replay their bars while on screen (ms) */
export const CHART_REPLAY_MS = 4000;

/**
 * Calls `onEnter` once, the first time `element` scrolls into view.
 * Returns a cleanup function.
 */
export function onFirstView(element: Element, onEnter: () => void, threshold = 0.4): () => void {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      onEnter();
    },
    { threshold },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
