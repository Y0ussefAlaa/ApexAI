/**
 * <DashboardCard> — a titled panel for one chart or list
 * (Revenue trends, Sales performance…). Optional `aside` sits on the end side.
 */
import { cn } from "@/lib/utils";

type DashboardCardProps = {
  title: string;
  description?: string;
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

export function DashboardCard({ title, description, aside, className, children }: DashboardCardProps) {
  return (
    <article className={cn("flex flex-col bg-background p-6 md:p-7", className)}>
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-title font-semibold text-foreground">{title}</h3>
          {description ? <p className="mt-[5px] text-body text-muted-foreground">{description}</p> : null}
        </div>
        {aside}
      </header>
      {children}
    </article>
  );
}
