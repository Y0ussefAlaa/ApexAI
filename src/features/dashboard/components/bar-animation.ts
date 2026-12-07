/**
 * Tailwind classes that make chart bars grow when their chart scrolls into view.
 * They only work inside <AnimateOnView> (components/ui/animate-on-view.tsx).
 * Add a per-bar delay with style={{ transitionDelay: `${index * 80}ms` }}.
 */

/** vertical bars: grow up from the baseline */
export const growUp =
  "origin-bottom transition-transform duration-700 ease-out motion-reduce:transition-none group-data-[animate=hidden]/animate:scale-y-0";

/** horizontal bars: grow from the start side (left in English, right in Arabic) */
export const growFromStart =
  "ltr:origin-left rtl:origin-right transition-transform duration-700 ease-out motion-reduce:transition-none group-data-[animate=hidden]/animate:scale-x-0";

/** labels that fade in with the bars */
export const fadeIn =
  "transition-opacity duration-500 motion-reduce:transition-none group-data-[animate=hidden]/animate:opacity-0";
