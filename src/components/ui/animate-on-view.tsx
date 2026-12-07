"use client";

/**
 * <AnimateOnView> — wraps a chart and tells its children when it scrolls into view,
 * through a data attribute: data-animate="hidden" → "shown".
 *
 * The children animate with plain Tailwind classes, e.g. a bar that grows up:
 *   origin-bottom transition-transform duration-700
 *   group-data-[animate=hidden]/animate:scale-y-0
 *
 * replayEvery (ms): while the chart stays on screen, its bars (elements with `data-bar`)
 * shrink and grow again every few seconds, each time in a different order, so the replay
 * never looks the same twice in a row. The values don't change: bars always end at the data.
 *
 * Without JavaScript or with "reduce motion" the attribute is never set,
 * so the chart is simply shown in its final state (and never replays).
 */
import { useLayoutEffect, useRef } from "react";
import { onFirstView, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AnimateOnViewProps = {
  /** replay the bars' animation this often (ms) while on screen; leave out to animate once */
  replayEvery?: number;
  className?: string;
  children: React.ReactNode;
};

export function AnimateOnView({ replayEvery, className, children }: AnimateOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    element.dataset.animate = "hidden"; // before the first paint: start from zero
    const stopWatching = onFirstView(element, () => {
      element.dataset.animate = "shown";
    });
    const stopReplaying = replayEvery ? replayWhileOnScreen(element, replayEvery) : undefined;
    return () => {
      stopWatching();
      stopReplaying?.();
      delete element.dataset.animate;
    };
  }, [replayEvery]);

  return (
    <div ref={ref} className={cn("group/animate", className)}>
      {children}
    </div>
  );
}

// ---- Replays ----

type Pattern = {
  /** when bar `index` of `count` starts growing, in ms */
  delay: (index: number, count: number) => number;
  /** a CSS easing; leave out to keep the class's ease-out */
  easing?: string;
};

// The first animation goes in reading order (start → end). Each replay takes the next pattern.
const patterns: Pattern[] = [
  { delay: (i, n) => (n - 1 - i) * 90 }, // from the end back to the start
  { delay: (i, n) => Math.abs(i - (n - 1) / 2) * 140 }, // from the middle out
  { delay: () => 0, easing: "cubic-bezier(0.34, 1.35, 0.64, 1)" }, // all together, with a small bounce
  { delay: (i) => i * 90 }, // start → end, like the first time
];

const SHRINK_MS = 300;

/**
 * Every `every` ms while `element` is at least 40% on screen: shrink its bars quickly,
 * then let them grow again in the next pattern. Returns a cleanup function.
 */
function replayWhileOnScreen(element: HTMLElement, every: number): () => void {
  let round = 0;
  let interval: number | undefined;
  let regrow: number | undefined;

  const replay = () => {
    if (document.hidden) return; // the tab is in the background
    const bars = Array.from(element.querySelectorAll<HTMLElement>("[data-bar]"));

    // 1. shrink, all bars at once (inline styles beat the Tailwind classes)
    for (const bar of bars) {
      bar.style.transitionDelay = "0ms";
      bar.style.transitionDuration = `${SHRINK_MS}ms`;
      bar.style.transitionTimingFunction = "ease-in";
    }
    element.dataset.animate = "hidden";

    // 2. grow again, in this round's order
    const pattern = patterns[round % patterns.length];
    round += 1;
    regrow = window.setTimeout(() => {
      bars.forEach((bar, index) => {
        bar.style.transitionDelay = `${Math.round(pattern.delay(index, bars.length))}ms`;
        bar.style.transitionDuration = ""; // back to the class's duration-700
        bar.style.transitionTimingFunction = pattern.easing ?? "";
      });
      element.dataset.animate = "shown";
    }, SHRINK_MS + 50);
  };

  // Replay only while at least 40% of the chart is on screen; scrolling away pauses it.
  // (intersectionRatio, not isIntersecting: isIntersecting stays true while even 1px shows)
  const observer = new IntersectionObserver(
    ([entry]) => {
      window.clearInterval(interval);
      if ((entry?.intersectionRatio ?? 0) >= 0.39) interval = window.setInterval(replay, every);
    },
    { threshold: 0.4 },
  );
  observer.observe(element);

  return () => {
    observer.disconnect();
    window.clearInterval(interval);
    window.clearTimeout(regrow);
  };
}
