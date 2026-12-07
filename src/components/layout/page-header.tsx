/**
 * <PageHeader> — the top of an app page: the page title (its only <h1>)
 * and one line under it saying what the page is for.
 */
import { cn } from "@/lib/utils";
import { DisplayHeading } from "./display-heading";

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-2", className)}>
      <DisplayHeading as="h1" size="page">
        {title}
      </DisplayHeading>
      {description ? <p className="text-body text-muted-foreground">{description}</p> : null}
    </header>
  );
}
