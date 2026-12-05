import type { Locale } from "./service-routes";

const labels = {
  "Abstract artwork": "اثر هنری انتزاعی",
  "Open menu": "باز کردن منو",
  "Close menu": "بستن منو",
  "RYCODE showcase": "ویترین رایکد",
  "RYCODE statistics": "آمار رایکد",
};

export function translateInteractive(source: string, locale: Locale) {
  if (locale === "en") return source;
  if (Object.hasOwn(labels, source))
    return labels[source as keyof typeof labels];
  if (/^[\d\s.,$%+\/[\]—-]+$/.test(source)) {
    return source
      .replace(/\./g, "")
      .replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[+digit]);
  }
  return source;
}
