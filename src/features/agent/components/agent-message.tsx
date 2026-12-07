/**
 * <AgentMessage> — Apex's answer: text first, then optional attachments
 * (numbers, charts) passed as children.
 */
import { cn } from "@/lib/utils";

export function AgentMessage({ text, className, children }: { text: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <p className="text-body leading-[1.65] text-foreground-secondary">{text}</p>
      {children}
    </div>
  );
}
