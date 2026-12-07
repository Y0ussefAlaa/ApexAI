/**
 * <EmptyState> — what a page or panel shows when there is nothing in it yet:
 * an icon, a short title, one sentence, and an optional next step (a button or link).
 */
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  /** a lucide icon element, e.g. <Database /> (it gets sized and colored here) */
  icon: React.ReactNode;
  title: string;
  body: string;
  /** the next step, e.g. a <Link> styled with buttonVariants() */
  action?: React.ReactNode;
  className?: string;
};

export function EmptyState({ icon, title, body, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-xl border border-dashed border-line/12 px-6 py-14 text-center md:py-20",
        className,
      )}
    >
      <span aria-hidden className="grid size-12 place-items-center rounded-xl bg-brand/12 text-brand-soft [&_svg]:size-6">
        {icon}
      </span>
      {/* h2: the page title above is the <h1> */}
      <h2 className="mt-5 text-title font-semibold text-foreground">{title}</h2>
      <p className="mt-2 max-w-[30rem] text-body text-pretty text-muted-foreground">{body}</p>
      {action ? <div className="mt-7">{action}</div> : null}
    </div>
  );
}
