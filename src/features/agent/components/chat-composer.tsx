/**
 * <ChatComposer> — the "Ask about your business…" box with the send button.
 * On the landing it is only a picture (hidden from screen readers).
 * The real chat will replace it with a client component (textarea + submit).
 */
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatComposer({ placeholder, className }: { placeholder: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex h-[46px] items-center justify-between gap-3 rounded-2xl border border-line/10 bg-surface-sunken ps-[15px] pe-1.5",
        className,
      )}
    >
      <span className="truncate text-sm text-muted-foreground">{placeholder}</span>
      <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        <ArrowUp className="size-4" />
      </span>
    </div>
  );
}
