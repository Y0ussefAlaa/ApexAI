/**
 * /activity — Activity log: every check, suggestion and decision, who made it and when.
 * For now: the empty state.
 */
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { appNavIcons } from "@/features/app-shell/components/nav-icons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("App.activity");
  return { title: t("title") };
}

export default function ActivityPage() {
  const t = useTranslations("App.activity");
  const Icon = appNavIcons.activity;

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      <EmptyState className="mt-8" icon={<Icon />} title={t("empty.title")} body={t("empty.body")} />
    </>
  );
}
