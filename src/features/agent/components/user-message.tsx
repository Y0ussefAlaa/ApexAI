/**
 * <UserMessage> — the user's question bubble, aligned to the end side.
 */
import { cn } from "@/lib/utils";

export function UserMessage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "ms-auto w-fit max-w-[85%] rounded-2xl bg-muted px-[15px] py-[11px] text-body leading-6 text-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
