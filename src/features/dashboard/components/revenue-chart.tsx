/**
 * <RevenueChart> — vertical bars, one per month, value on top and month below.
 * Pure HTML/CSS (no chart library). Bars grow up and values count when it scrolls into view.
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

const barTone = {
  default: "bg-brand/40",
  highlight: "bg-brand/50",
  negative: "bg-destructive/35",
};

const BAR_MAX_HEIGHT = 156; // px, from Figma

export function RevenueChart({ label, bars, className }: { label: string; bars: RevenueBar[]; className?: string }) {
  return (
    <AnimateOnView className={className}>
    <ol aria-label={label} className="relative flex h-[12.8125rem] items-end gap-2 md:gap-3">
      {/* baseline under the bars (25px = gap + month label) */}
      <span aria-hidden className="absolute inset-x-0 bottom-[25px] h-px bg-line/12" />
      {bars.map(({ key, label: month, value, ratio, tone = "default" }, index) => (
        <li key={key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
          <span className={cn("text-caption", tone === "highlight" ? "text-foreground" : "text-muted-foreground")}>
            <AnimatedNumber value={value} />
          </span>
          <span
            aria-hidden
            className={cn("mt-2 w-full rounded-t-2xl", growUp, barTone[tone])}
            style={{ height: `${Math.round(ratio * BAR_MAX_HEIGHT)}px`, transitionDelay: `${index * 80}ms` }}
          />
          <span className="mt-2.5 text-caption text-muted-foreground">{month}</span>
        </li>
      ))}
    </ol>
    </AnimateOnView>
  );
}
