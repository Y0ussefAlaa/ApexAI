"use client";

/**
 * <AnimateOnView> — wraps a chart and tells its children when it scrolls into view,
 * through a data attribute: data-animate="hidden" → "shown".
 *
 * The children animate with plain Tailwind classes, e.g. a bar that grows up:
 *   origin-bottom transition-transform duration-700
 *   group-data-[animate=hidden]/animate:scale-y-0
 *
 * Without JavaScript or with "reduce motion" the attribute is never set,
 * so the chart is simply shown in its final state.
 */
import { useLayoutEffect, useRef } from "react";
import { onFirstView, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function AnimateOnView({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    element.dataset.animate = "hidden"; // before the first paint: start from zero
    const stopWatching = onFirstView(element, () => {
      element.dataset.animate = "shown";
    });
    return () => {
      stopWatching();
      delete element.dataset.animate;
    };
  }, []);

  return (
    <div ref={ref} className={cn("group/animate", className)}>
      {children}
    </div>
  );
}
