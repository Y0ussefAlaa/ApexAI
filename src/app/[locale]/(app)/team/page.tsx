/**
 * /team — Team & roles: who uses Apex, and what each person can see and approve.
 * For now: the empty state.
 */
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { appNavIcons } from "@/features/app-shell/components/nav-icons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("App.team");
  return { title: t("title") };
}

export default function TeamPage() {
  const t = useTranslations("App.team");
  const Icon = appNavIcons.team;

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      <EmptyState className="mt-8" icon={<Icon />} title={t("empty.title")} body={t("empty.body")} />
    </>
  );
}
