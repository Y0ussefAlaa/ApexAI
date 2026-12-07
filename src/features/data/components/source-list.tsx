/**
 * <SourceList> — the files and sheets Apex already reads. Each card shows the name and type,
 * what Apex reads it as, how many rows, the last update, problems found, and how complete it is.
 */
import { useLocale, useTranslations } from "next-intl";
import { dataSources } from "@/config/data-sources";
import { completeness, type SourceFile } from "@/data/demo-files";
import { formatDay, formatNumber, formatPercent, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

type SourceListProps = {
  sources: SourceFile[];
  className?: string;
};

export function SourceList({ sources, className }: SourceListProps) {
  const t = useTranslations("App.data");
  const locale = useLocale();

  return (
    <section aria-labelledby="sources-title" className={cn("flex flex-col gap-4", className)}>
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="sources-title" className="text-title font-semibold text-foreground">
          {t("sources.title")}
        </h2>
        <p className="text-meta text-muted-foreground">{t("sources.count", { count: sources.length })}</p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sources.map((source) => {
          const dot = dataSources.find((s) => s.key === source.type)?.dot;
          const complete = completeness(source);
          const updated = source.synced
            ? t("sources.synced", { date: formatDay(source.updated, locale), time: formatTime(source.updated, locale) })
            : t("sources.updated", { date: formatDay(source.updated, locale) });
          const details = [
            t(`tables.${source.table}`),
            t("rows", { count: source.rows, rows: formatNumber(source.rows, locale) }),
            updated,
          ];

          return (
            <li key={source.name} className="flex flex-col gap-4 rounded-xl border border-line/8 bg-card p-4">
              <div className="flex flex-col gap-1.5">
                <p className="flex items-center gap-2">
                  <span aria-hidden className={cn("size-2 shrink-0 rounded-[2px]", dot)} />
                  {/* <bdi>: a file name keeps its own direction inside Arabic text */}
                  <bdi className="min-w-0 truncate text-ui font-medium text-foreground">{source.name}</bdi>
                  <span className="ms-auto shrink-0 text-caption text-muted-foreground">{t(`types.${source.type}`)}</span>
                </p>
                <p className="text-meta text-muted-foreground">{details.join(" · ")}</p>
                {source.issues.map((issue) => (
                  <p key={issue.key} className="text-meta text-warning">
                    {t(`sources.issues.${issue.key}`, { count: issue.rows, rows: formatNumber(issue.rows, locale) })}
                  </p>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-3">
                {/* The bar is a picture of the percentage next to it */}
                <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-line/8">
                  <span
                    className={cn("block h-full rounded-full", source.issues.length > 0 ? "bg-warning" : "bg-success")}
                    style={{ width: `${complete * 100}%` }}
                  />
                </span>
                <span className="shrink-0 text-caption text-muted-foreground">
                  {t("sources.complete", { percent: formatPercent(complete, locale) })}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
