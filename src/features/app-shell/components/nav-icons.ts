/**
 * The icon of each app page. Used by the sidebar links and by each page's empty state,
 * so a page has the same icon everywhere.
 */
import {
  ClipboardCheck,
  Database,
  History,
  LayoutDashboard,
  Lightbulb,
  MessageSquare,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { AppPageKey } from "@/config/site";

export const appNavIcons: Record<AppPageKey, LucideIcon> = {
  dashboard: LayoutDashboard,
  chat: MessageSquare,
  insights: Lightbulb,
  approvals: ClipboardCheck,
  activity: History,
  data: Database,
  team: Users,
};
