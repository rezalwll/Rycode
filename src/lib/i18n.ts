import persian from "@/locales/fa.json";
import { translateInteractive } from "./interactive-translations";
import type { Locale } from "./service-routes";

export { localizedHref, type Locale } from "./service-routes";
const dictionary: Record<string, string> = persian;

export function translate(source: string, locale: Locale): string {
  if (locale === "en") return source;
  const normalized = source.replace(/\s+/g, " ").trim();
  if (Object.hasOwn(dictionary, source)) return dictionary[source];
  if (Object.hasOwn(dictionary, normalized)) return dictionary[normalized];
  const date = source.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (date)
    return new Intl.DateTimeFormat("fa-IR-u-ca-gregory", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(+date[3], +date[1] - 1, +date[2])));
  const interactive = translateInteractive(source, locale);
  if (interactive !== source) return interactive;
  const normalizedLabel = translateInteractive(normalized, locale);
  return normalizedLabel === normalized ? source : normalizedLabel;
}
