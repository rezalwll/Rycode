import { getTranslations } from "@/lib/i18n-server";
import { SiteFooter as SourceFooter } from "./source-footer/footer";
import ReferenceMoments from "./source-footer/reference-moments";
import "./source-footer/footer.css";

export async function SiteFooter() {
  const { locale } = await getTranslations();
  return (
    <div className="rycode-footer-source" dir={locale === "fa" ? "rtl" : "ltr"}>
      <ReferenceMoments locale={locale} />
      <SourceFooter locale={locale} />
    </div>
  );
}
