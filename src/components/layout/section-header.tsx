/**
 * <SectionHeader> — eyebrow + big title on the start side, intro on the end side.
 * Desktop: the intro is bottom-aligned with the title. Mobile: everything stacks.
 */
import { cn } from "@/lib/utils";
import { DisplayHeading } from "./display-heading";
import { Eyebrow } from "./eyebrow";

type SectionHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
};

export function SectionHeader({ eyebrow, title, intro, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "grid gap-4 lg:grid-cols-[minmax(0,40rem)_minmax(0,27.5rem)] lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-4 md:gap-3.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <DisplayHeading>{title}</DisplayHeading>
      </div>
      {intro ? <p className="text-body text-muted-foreground lg:text-body-lg">{intro}</p> : null}
    </div>
  );
}
