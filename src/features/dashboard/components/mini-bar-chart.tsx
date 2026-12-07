/**
 * <MiniBarChart> — a tiny bar chart (e.g. weekly orders inside a chat answer).
 * Screen readers get the numbers through `label`. Bars grow up on first view.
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

export function MiniBarChart({ label, bars, className }: { label: string; bars: MiniBar[]; className?: string }) {
  return (
    <AnimateOnView className={className}>
      <div role="img" aria-label={label} className="flex h-11 items-end gap-1.5">
        {bars.map(({ key, ratio, tone = "neutral" }, index) => (
          <span
            key={key}
            className={cn("flex-1 rounded-t-2xl", growUp, tone === "negative" ? "bg-destructive" : "bg-line/25")}
            style={{ height: `${ratio * 100}%`, transitionDelay: `${index * 100}ms` }}
          />
        ))}
      </div>
    </AnimateOnView>
  );
}
