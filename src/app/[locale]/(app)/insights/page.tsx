/**
 * /insights — what Apex found in the data: problems, opportunities and strengths,
 * each with the numbers behind it. For now: the empty state (no data yet).
 */
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { routes } from "@/config/site";
import { appNavIcons } from "@/features/app-shell/components/nav-icons";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("App.insights");
  return { title: t("title") };
}

export default function InsightsPage() {
  const t = useTranslations("App");
  const Icon = appNavIcons.insights;

  return (
    <>
      <PageHeader title={t("insights.title")} description={t("insights.description")} />
      <EmptyState
        className="mt-8"
        icon={<Icon />}
        title={t("insights.empty.title")}
        body={t("insights.empty.body")}
        action={
          <Link href={routes.data} className={buttonVariants({ size: "sm" })}>
            {t("addData")}
          </Link>
        }
      />
    </>
  );
}
