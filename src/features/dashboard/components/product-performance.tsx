/**
 * <ProductPerformance> — one row per product: name · revenue, change %, and a bar.
 * Bars grow and percentages count when the list scrolls into view;
 * the bars grow again every `replayEvery` ms if it is set.
 */
import { AnimatedNumber } from "@/components/ui/animated-number";
import { AnimateOnView } from "@/components/ui/animate-on-view";
import { cn } from "@/lib/utils";
import { growFromStart } from "./bar-animation";
import { textTone, type TextTone } from "./tones";

export type ProductRow = {
  key: string;
  /** "Product A · $57.4K" */
  label: string;
  /** "−4.4%" */
  change: string;
  changeTone?: TextTone;
  /** bar length from 0 to 1 */
  ratio: number;
  tone?: "primary" | "primary-soft" | "negative";
};

const barTone = {
  primary: "bg-primary",
  "primary-soft": "bg-primary/60",
  negative: "bg-destructive",
};

type ProductPerformanceProps = {
  rows: ProductRow[];
  /** replay the grow animation this often (ms) while the list is on screen */
  replayEvery?: number;
  className?: string;
};

export function ProductPerformance({ rows, replayEvery, className }: ProductPerformanceProps) {
  return (
    <AnimateOnView className={className} replayEvery={replayEvery}>
    <ul className="flex flex-col gap-4">
      {rows.map(({ key, label, change, changeTone = "negative", ratio, tone = "primary" }, index) => (
        <li key={key}>
          <div className="flex items-center justify-between gap-4 text-sm/[1.2]">
            <span className="text-foreground">{label}</span>
            <span className={textTone[changeTone]}>
              <AnimatedNumber value={change} />
            </span>
          </div>
          {/* the bar grows from the start side, so it flips by itself in Arabic */}
          <div aria-hidden className="mt-2 h-2 rounded-full bg-line/5">
            <div
              data-bar
              className={cn("h-full rounded-full", growFromStart, barTone[tone])}
              style={{ width: `${ratio * 100}%`, transitionDelay: `${index * 120}ms` }}
            />
          </div>
        </li>
      ))}
    </ul>
    </AnimateOnView>
  );
}
