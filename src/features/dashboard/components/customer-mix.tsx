/**
 * <CustomerMix> — returning vs new customers per week, as split bars + legend.
 * Bars grow and percentages count when it scrolls into view;
 * the bars grow again every `replayEvery` ms if it is set.
 */
import { AnimatedNumber } from "@/components/ui/animated-number";
import { AnimateOnView } from "@/components/ui/animate-on-view";
import { cn } from "@/lib/utils";
import { growFromStart } from "./bar-animation";

export type MixRow = {
  key: string;
  /** "Week 1" */
  label: string;
  /** returning share from 0 to 1 */
  share: number;
  /** "38%" */
  shareText: string;
};

type CustomerMixProps = {
  rows: MixRow[];
  returningLabel: string;
  newLabel: string;
  /** replay the grow animation this often (ms) while the chart is on screen */
  replayEvery?: number;
  className?: string;
};

export function CustomerMix({ rows, returningLabel, newLabel, replayEvery, className }: CustomerMixProps) {
  return (
    <AnimateOnView className={className} replayEvery={replayEvery}>
      <ul className="flex flex-col gap-3">
        {rows.map(({ key, label, share, shareText }, index) => (
          <li key={key} className="grid grid-cols-[4.25rem_minmax(0,1fr)_3.25rem] items-center">
            <span className="text-meta text-muted-foreground">{label}</span>
            <span
              aria-hidden
              data-bar
              className={cn("flex h-2.5", growFromStart)}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="h-full rounded-full bg-brand" style={{ width: `${share * 100}%` }} />
              <span className="h-full flex-1 rounded-full bg-chart-new/30" />
            </span>
            <span className="text-end text-meta text-foreground">
              <span className="sr-only">{returningLabel}: </span>
              <AnimatedNumber value={shareText} />
            </span>
          </li>
        ))}
      </ul>
      <ul aria-hidden className="mt-[18px] flex gap-5 text-caption text-muted-foreground">
        <li className="flex items-center gap-1.5">
          <span className="size-2 bg-brand" />
          {returningLabel}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-2 bg-chart-new/45" />
          {newLabel}
        </li>
      </ul>
    </AnimateOnView>
  );
}
