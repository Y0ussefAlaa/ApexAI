/**
 * <MiniBarChart> — a tiny bar chart (e.g. weekly orders inside a chat answer).
 * Narrow bars side by side from the start side. Screen readers get the numbers through `label`.
 * Bars grow up on first view, and again every `replayEvery` ms if it is set.
 */
import { AnimateOnView } from "@/components/ui/animate-on-view";
import { cn } from "@/lib/utils";
import { growUp } from "./bar-animation";

export type MiniBar = {
  key: string;
  /** bar height from 0 to 1 */
  ratio: number;
  tone?: "neutral" | "negative";
};

type MiniBarChartProps = {
  label: string;
  bars: MiniBar[];
  /** replay the grow animation this often (ms) while the chart is on screen */
  replayEvery?: number;
  className?: string;
};

export function MiniBarChart({ label, bars, replayEvery, className }: MiniBarChartProps) {
  return (
    <AnimateOnView className={className} replayEvery={replayEvery}>
      <div role="img" aria-label={label} className="flex h-11 items-end gap-2">
        {bars.map(({ key, ratio, tone = "neutral" }, index) => (
          <span
            key={key}
            data-bar
            className={cn("w-8 rounded-t-lg", growUp, tone === "negative" ? "bg-destructive" : "bg-line/25")}
            style={{ height: `${ratio * 100}%`, transitionDelay: `${index * 100}ms` }}
          />
        ))}
      </div>
    </AnimateOnView>
  );
}
