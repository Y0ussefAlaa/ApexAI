/**
 * <RevenueChart> — vertical bars, one per month, value on top and month below.
 * Pure HTML/CSS (no chart library). Bars grow up and values count when it scrolls into view;
 * the bars grow again every `replayEvery` ms if it is set.
 */
import { AnimatedNumber } from "@/components/ui/animated-number";
import { AnimateOnView } from "@/components/ui/animate-on-view";
import { cn } from "@/lib/utils";
import { growUp } from "./bar-animation";

export type RevenueBar = {
  key: string;
  /** month name under the bar */
  label: string;
  /** formatted value above the bar ("$128K") */
  value: string;
  /** bar height from 0 to 1 (value ÷ biggest value) */
  ratio: number;
  /** highlight = the month we compare against, negative = a drop */
  tone?: "default" | "highlight" | "negative";
};

// See-through bars look deep on the dark page but washed out on a light one,
// so light mode uses stronger fills.
const barTone = {
  default: "bg-brand/40 light:bg-brand/55",
  highlight: "bg-brand/50 light:bg-brand/80",
  negative: "bg-destructive/35 light:bg-destructive/55",
};

const BAR_MAX_HEIGHT = 156; // px, from Figma

type RevenueChartProps = {
  label: string;
  bars: RevenueBar[];
  /** replay the grow animation this often (ms) while the chart is on screen */
  replayEvery?: number;
  className?: string;
};

export function RevenueChart({ label, bars, replayEvery, className }: RevenueChartProps) {
  return (
    <AnimateOnView className={className} replayEvery={replayEvery}>
    <ol aria-label={label} className="relative flex h-[12.8125rem] items-end gap-2 md:gap-3">
      {/* baseline under the bars (25px = gap + month label) */}
      <span aria-hidden className="absolute inset-x-0 bottom-[25px] h-px bg-line/12" />
      {bars.map(({ key, label: month, value, ratio, tone = "default" }, index) => (
        <li key={key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
          <span className={cn("text-caption", tone === "highlight" ? "text-foreground" : "text-muted-foreground")}>
            <AnimatedNumber value={value} />
          </span>
          {/* max-w-12: bars stay 48px wide and centered, however wide the column is */}
          <span
            aria-hidden
            data-bar
            className={cn("mt-2 w-full max-w-12 rounded-t-lg", growUp, barTone[tone])}
            style={{ height: `${Math.round(ratio * BAR_MAX_HEIGHT)}px`, transitionDelay: `${index * 80}ms` }}
          />
          <span className="mt-2.5 text-caption text-muted-foreground">{month}</span>
        </li>
      ))}
    </ol>
    </AnimateOnView>
  );
}
