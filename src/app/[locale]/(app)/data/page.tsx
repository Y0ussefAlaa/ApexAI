/**
 * /data — the files Apex reads (orders, customers, products, invoices, stock) and how
 * complete they are, plus a new file waiting to be imported.
 * Sample data for now (src/data/demo-files.ts); the API will send the same shapes.
 */
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { demoImport, demoSources } from "@/data/demo-files";
import { appNavIcons } from "@/features/app-shell/components/nav-icons";
import { ImportReview } from "@/features/data/components/import-review";
import { SourceList } from "@/features/data/components/source-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("App.data");
  return { title: t("title") };
}

export default function DataPage() {
  const t = useTranslations("App.data");
  const Icon = appNavIcons.data;

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      {/* A new account has no files yet: then the page shows the empty state */}
      {demoSources.length > 0 ? (
        <div className="mt-8 flex flex-col gap-8">
          <SourceList sources={demoSources} />
          <ImportReview draft={demoImport} />
        </div>
      ) : (
        <EmptyState className="mt-8" icon={<Icon />} title={t("empty.title")} body={t("empty.body")} />
      )}
    </>
  );
}
