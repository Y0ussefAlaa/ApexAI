/**
 * /chat — Ask Apex: questions about the business, answered from its own data.
 * For now: the empty state (no data to answer from yet).
 * Next: the conversation, reusing features/agent (docs/roadmap.md, Phase 4).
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
  const t = await getTranslations("App.chat");
  return { title: t("title") };
}

export default function ChatPage() {
  const t = useTranslations("App");
  const Icon = appNavIcons.chat;

  return (
    <>
      <PageHeader title={t("chat.title")} description={t("chat.description")} />
      <EmptyState
        className="mt-8"
        icon={<Icon />}
        title={t("chat.empty.title")}
        body={t("chat.empty.body")}
        action={
          <Link href={routes.data} className={buttonVariants({ size: "sm" })}>
            {t("addData")}
          </Link>
        }
      />
    </>
  );
}
