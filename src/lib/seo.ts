import type { Metadata } from "next";
import { localizedHref, translate, type Locale } from "./i18n";
export function siteUrl() {
  const origin = new URL(
    process.env.SITE_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://127.0.0.1:3014",
  );
  if (!/^https?:$/.test(origin.protocol)) throw new Error("Invalid site URL");
  return origin.origin;
}
export function absoluteUrl(path: string) {
  return new URL(path, siteUrl()).href;
}
export function cleanPath(path: string) {
  return (
    (path.split(/[?#]/)[0].replace(/^\/(?:fa|en)(?=\/|$)/, "") || "/").replace(
      /\/$/,
      "",
    ) || "/"
  );
}
const descriptions: Record<string, Record<Locale, string>> = {
  "/": {
    fa: "رایکد؛ طراحی سایت و فروشگاه، توسعه نرم‌افزار اختصاصی، رفع باگ، سئو و خودکارسازی برای کسب‌وکار شما",
    en: "RYCODE builds websites, online stores, custom software and workflow automation, with SEO, bug fixes and ongoing support.",
  },
  "/contact": {
    fa: "برای طراحی سایت، توسعه نرم‌افزار یا بررسی پروژه فعلی با رایکد تماس بگیرید و درخواست خود را ثبت کنید",
    en: "Send RYCODE a project inquiry for website design, custom software or help with an existing project.",
  },
  "/work": {
    fa: "پروژه‌های رایکد در طراحی و توسعهٔ تجربه‌های دیجیتال، همراه با جزئیات اجرا و رویکرد طراحی",
    en: "Explore RYCODE's digital projects, design approaches and delivery process.",
  },
  "/blog": {
    fa: "راهنمای انتخاب سایت، نرم‌افزار، سئو و خودکارسازی برای کسب‌وکار؛ مقایسه راه‌حل‌ها، هزینه‌ها و نکات سفارش و نگهداری پروژه با رایکد",
    en: "Practical RYCODE guides to choosing websites, business software, SEO and automation. Compare options, understand costs and plan your next project.",
  },
  "/services": {
    fa: "خدمات رایکد؛ طراحی سایت و فروشگاه، نرم‌افزار، رفع باگ، ربات، سئو، اکسل و پشتیبانی",
    en: "Explore RYCODE's website, software, SEO, automation, data and support services.",
  },
};
export function pageMetadata({
  path,
  locale,
  title,
  description,
  image = "/brand/og-card.png",
  locales = ["fa", "en"],
  noIndex = false,
}: {
  path: string;
  locale: Locale;
  title: string;
  description: string;
  image?: string;
  locales?: Locale[];
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(localizedHref(cleanPath(path), locale));
  const imageUrl = absoluteUrl(image);
  const languages = Object.fromEntries(
    locales.map((l) => [
      l === "fa" ? "fa-IR" : "en",
      absoluteUrl(localizedHref(cleanPath(path), l)),
    ]),
  );
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...languages,
        "x-default": absoluteUrl(
          localizedHref(cleanPath(path), locales.includes("fa") ? "fa" : "en"),
        ),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "RYCODE",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      type: "website",
      images: [{
        url: imageUrl,
        ...(image === "/brand/og-card.png" && { width: 1200, height: 630 }),
        alt: title,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: !noIndex && process.env.INDEXABLE === "true",
      follow: !noIndex,
    },
  };
}
export function metadataForPath(path: string, locale: Locale) {
  const normalized = cleanPath(path);
  const group = normalized.startsWith("/blog/")
    ? "/blog"
    : normalized.startsWith("/work/")
      ? "/work"
      : normalized;
  const title =
    normalized === "/blog"
      ? locale === "fa"
        ? "بلاگ رایکد"
        : "RYCODE business journal"
      : translate(
          normalized === "/contact"
            ? "Contact"
            : normalized === "/work"
              ? "Projects"
              : normalized === "/blog"
                ? "Blog"
                : "RYCODE",
          locale,
        );
  return pageMetadata({
    path: normalized,
    locale,
    title,
    description: (descriptions[group] ?? descriptions["/"])[locale],
    noIndex: /^\/(admin|login|preview|search)(?:\/|$)/.test(normalized),
  });
}
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
