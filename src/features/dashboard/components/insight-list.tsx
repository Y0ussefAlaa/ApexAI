/**
 * <InsightList> — short findings with a colored marker and a status tag
 * ("Needs attention", "Opportunity", "Strength").
 */
import { cn } from "@/lib/utils";
import { statusTone, type StatusTone } from "./tones";

export type Insight = {
  key: string;
  text: string;
  tag: string;
  tone: StatusTone;
};

export function InsightList({ items, className }: { items: Insight[]; className?: string }) {
  return (
    <ul className={cn("border-t border-line/8", className)}>
      {items.map(({ key, text, tag, tone }) => (
        <li
          key={key}
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-b border-line/8 py-3.5 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
        >
          <span aria-hidden className={cn("size-[11px] self-start mt-[6px] sm:mt-0 sm:self-center", statusTone[tone].dot)} />
          <p className="text-ui leading-normal text-foreground">{text}</p>
          <span
            className={cn(
              "col-start-2 justify-self-start rounded-full border px-[9px] py-1 text-caption sm:col-start-3",
              statusTone[tone].tag,
            )}
          >
            {tag}
          </span>
        </li>
      ))}
    </ul>
  );
}
