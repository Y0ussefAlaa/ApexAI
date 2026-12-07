"use client";

/**
 * <AnimatedNumber> — counts a formatted number up from 0 when it scrolls into view.
 * Give it the final text ("$132,000", "−12.0%", "4 connected"): it finds the
 * number inside, keeps everything around it, and counts.
 *
 * - The server sends the final text, so the number is right without JavaScript
 *   and for search engines; the count starts in the browser.
 * - The space is reserved with the final text, so nothing around it jumps.
 * - Skipped when "reduce motion" is on. Text without a number is shown as is.
 */
import { useLayoutEffect, useRef } from "react";
import { easeOutCubic, onFirstView, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NUMBER = /\d[\d,]*(?:\.\d+)?/;

type AnimatedNumberProps = {
  value: string;
  /** milliseconds */
  duration?: number;
  className?: string;
};

export function AnimatedNumber({ value, duration = 1200, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);

  // useLayoutEffect: swap to "0" before the first paint, so the final value never flashes
  useLayoutEffect(() => {
    const element = ref.current;
    const match = value.match(NUMBER);
    if (!element || !match || match.index === undefined || prefersReducedMotion()) return;

    const raw = match[0];
    const target = Number.parseFloat(raw.replaceAll(",", ""));
    const decimals = raw.split(".")[1]?.length ?? 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + raw.length);
    const format = (n: number) =>
      prefix +
      n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: raw.includes(","),
      }) +
      suffix;

    let frame = 0;
    element.textContent = format(0);

    const stopWatching = onFirstView(element, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        element.textContent = progress < 1 ? format(target * easeOutCubic(progress)) : value;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, 0.6);

    return () => {
      stopWatching();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value, duration]);

  if (!NUMBER.test(value)) return <>{value}</>;

  return (
    <span className={cn("relative inline-block whitespace-nowrap tabular-nums", className)}>
      {/* invisible final text keeps the width; the visible copy on top counts */}
      <span aria-hidden className="invisible">
        {value}
      </span>
      <span ref={ref} aria-hidden className="absolute inset-0">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
