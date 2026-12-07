/**
 * <CornerMarks> — the small "+" marks at the corners of framed boxes
 * (hero, video, chat panel, final CTA). Put it inside a `relative` parent.
 */
import { cn } from "@/lib/utils";

const corners = [
  "-top-[5px] -start-[5px]",
  "-top-[5px] -end-[5px]",
  "-bottom-[5px] -start-[5px]",
  "-bottom-[5px] -end-[5px]",
];

export function CornerMarks({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {corners.map((position) => (
        <span
          key={position}
          className={cn(
            "absolute size-[11px]",
            "before:absolute before:start-[5px] before:top-0 before:h-full before:w-px before:bg-muted-foreground",
            "after:absolute after:start-0 after:top-[5px] after:h-px after:w-full after:bg-muted-foreground",
            position,
          )}
        />
      ))}
    </div>
  );
}
