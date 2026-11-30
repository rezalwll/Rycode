"use client";

import Link, { useLinkStatus } from "next/link";
import { useSearchParams } from "next/navigation";
import { createPortal } from "react-dom";
import type { ComponentProps } from "react";
import type { Locale } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
import { BrandLoadingMark } from "./BrandLoading";
import styles from "./BrandLoading.module.css";

function NavigationLoadingIndicator({ locale }: { locale: Locale }) {
  const fa = locale === "fa";

  return (
    <div
      className={styles.navigation}
      data-brand-loading="navigation"
      role="status"
      dir={fa ? "rtl" : "ltr"}
      lang={fa ? "fa" : "en"}
    >
      <span className={styles.progressLine} aria-hidden="true" />
      <div className={styles.chip}>
        <BrandLoadingMark />
        <span>{fa ? "در حال بارگذاری…" : "Loading…"}</span>
      </div>
    </div>
  );
}

function NavigationLoading({ locale }: { locale?: Locale }) {
  const { pending } = useLinkStatus();
  const { locale: currentLocale } = useLocale();
  if (!pending) return null;

  return createPortal(
    <NavigationLoadingIndicator locale={locale ?? currentLocale} />,
    document.body,
  );
}

export function NavigationLoadingPreview({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  return searchParams.get("loading-preview") === "1" ? (
    <NavigationLoadingIndicator locale={locale} />
  ) : null;
}

export function ProgressLink({
  children,
  loadingLocale,
  ...props
}: ComponentProps<typeof Link> & { loadingLocale?: Locale }) {
  return (
    <Link {...props}>
      {children}
      <NavigationLoading locale={loadingLocale} />
    </Link>
  );
}
