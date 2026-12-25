import Script from "next/script";
import { getTranslations } from "@/lib/i18n-server";
import type { Metadata } from "next";
import "./globals.css";
import "./brand.css";
import "./hover.css";
import "./line-trace.css";
import "./locale.css";
import "./services.css";
import "./home-theme.css";
import "./public-theme.css";
import "./interaction-refinements.css";
import "./blog-theme.css";
import "./public-buttons.css";
import { getLocale } from "@/lib/i18n-server";
import { headers } from "next/headers";
import { metadataForPath, siteUrl } from "@/lib/seo";
import { LocaleProvider } from "@/components/LocaleProvider";
import { initializeTheme } from "@/lib/theme-preference";
export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getTranslations();
  return {
    metadataBase: new URL(siteUrl()),
    ...metadataForPath((await headers()).get("x-rycode-path") || "/", locale),
    title: {
      default: t("RYCODE"),
      template: t("%s | RYCODE"),
    },
    applicationName: "RYCODE",
  };
}
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
        <Script src="/dropdown.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
