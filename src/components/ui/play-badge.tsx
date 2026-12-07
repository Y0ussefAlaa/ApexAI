/**
 * <PlayBadge> — the round purple play icon used on the intro video.
 */
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

export function PlayBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-14 place-items-center rounded-full bg-primary text-primary-foreground transition-transform md:size-18",
        className,
      )}
    >
      {/* the triangle sits a bit right of center so it looks centered (not flipped in Arabic) */}
      <Play className="size-6 translate-x-0.5 fill-current" />
    </span>
  );
}
