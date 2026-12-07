/**
 * Language-aware navigation helpers.
 * Always import Link / redirect / usePathname / useRouter from here,
 * not from "next/link" or "next/navigation", so the language stays in the URL.
 */
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
