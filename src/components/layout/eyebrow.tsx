/**
 * <Eyebrow> — the small label above section titles: purple diamond + text.
 */
import { cn } from "@/lib/utils";

// Uppercase + letter-spacing only in English (Arabic has no capitals,
// and letter-spacing breaks the joined letters).
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal",
        className,
      )}
    >
      <span aria-hidden className="size-[7px] shrink-0 rotate-45 bg-brand" />
      {children}
    </p>
  );
}
