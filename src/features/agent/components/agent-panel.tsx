/**
 * <AgentPanel> — the chat window frame: "Ask Apex" header + a column for messages.
 * On the landing it shows a sample conversation; the real chat screen will reuse it.
 */
import { cn } from "@/lib/utils";

type AgentPanelProps = {
  title: string;
  /** describes the whole panel for screen readers */
  label: string;
  className?: string;
  children: React.ReactNode;
};

export function AgentPanel({ title, label, className, children }: AgentPanelProps) {
  return (
    <figure aria-label={label} className={cn("flex flex-col border border-line/10 bg-card", className)}>
      <div className="flex h-[52px] items-center gap-2 border-b border-line/7 px-5">
        <span aria-hidden className="size-[11px] bg-info" />
        <p className="text-ui font-medium text-foreground">{title}</p>
      </div>
      <div className="flex flex-col px-4 pt-6 pb-[23px] sm:px-[22px]">{children}</div>
    </figure>
  );
}
