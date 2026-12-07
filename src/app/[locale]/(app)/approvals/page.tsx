/**
 * /approvals — actions Apex suggests (a purchase order, a message to customers…),
 * each waiting for someone to approve or decline it. For now: the empty state.
 */
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { appNavIcons } from "@/features/app-shell/components/nav-icons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("App.approvals");
  return { title: t("title") };
}

export default function ApprovalsPage() {
  const t = useTranslations("App.approvals");
  const Icon = appNavIcons.approvals;

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      <EmptyState className="mt-8" icon={<Icon />} title={t("empty.title")} body={t("empty.body")} />
    </>
  );
}
