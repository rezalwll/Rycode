import Link from "next/link";
import { ActionBannerArt } from "./ActionBannerArt";
import { BrandBanner } from "./BrandBanner";
import { DisclosureIcon } from "./DisclosureIcon";
import { ArrowUpLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { getTranslations } from "@/lib/i18n-server";
import styles from "./FaqSection.module.css";

export type FaqEntry = { question: string; answer: string };

/** Shared by the public defaults and the administrator's published questions. */
export async function FaqSection({
  entries,
  home = false,
}: {
  entries: FaqEntry[];
  home?: boolean;
}) {
  const { locale, href } = await getTranslations();
  const fa = locale === "fa";
  return (
    <section
      className={styles.section}
      aria-labelledby="faq-title"
      dir={fa ? "rtl" : "ltr"}
    >
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 id="faq-title">
            {fa ? "سؤال از شما، پاسخ از ما" : "Your questions, answered"}
          </h2>
          <p className={styles.description}>
            {fa
              ? "هر چیزی که پیش از شروع همکاری خوب است بدانید"
              : "Everything worth knowing before we build together."}
          </p>
        </div>
        <div className={styles.questions}>
          {entries.map((entry, index) => (
            <details
              className={styles.item}
              name="public-faq"
              key={entry.question}
              open={index === 0}
            >
              <summary>
                <span className={styles.number}>
                  {new Intl.NumberFormat(fa ? "fa" : "en", {
                    minimumIntegerDigits: 2,
                  }).format(index + 1)}
                </span>
                <span className={styles.question}>{entry.question}</span>
                <DisclosureIcon />
              </summary>
              <div className={styles.answer}>
                <p>{entry.answer}</p>
              </div>
            </details>
          ))}
        </div>
        {home ? (
          <BrandBanner
            id="home-project-invite"
            className={styles.homeInvite}
            title={
              fa
                ? "قدم بعدی پروژه‌ات چیه؟"
                : "What’s next for your project?"
            }
            description={
              fa
                ? "از هدفت، زمان‌بندی و چیزی که الان داری بگو. با هم مشخص می‌کنیم از کجا شروع کنیم."
                : "Tell us what you want to achieve, what you already have, and when you need it. We’ll figure out where to start together."
            }
          >
            <div className={styles.homeInviteActions}>
              <Link data-fill-button href={href("/contact")}>
                {fa ? "شروع گفت‌وگو" : "Start a conversation"}
              </Link>
              <Link data-secondary-action href={href("/services")}>
                {fa ? "همه خدمات" : "All services"}
              </Link>
            </div>
          </BrandBanner>
        ) : (
          <div
            className={styles.help}
            data-action-banner="quiet"
            data-closing-banner="standard"
            data-banner-layout="side"
          >
            <span className={styles.helpIcon} aria-hidden="true">
              <MessageCircle size={22} strokeWidth={1.5} />
            </span>
            <div className={styles.helpCopy}>
              <h3>{fa ? "هنوز سؤالی دارید؟" : "Still have a question?"}</h3>
              <p>
                {fa
                  ? "درباره پروژه‌تان با هم صحبت کنیم"
                  : "Let’s talk about your project."}
              </p>
            </div>
            <Link
              className={styles.contact}
              href={href("/contact")}
              data-fill-button
            >
              {fa ? "گفت‌وگو با رایکد" : "Talk to RYCODE"}
              {fa ? (
                <ArrowUpLeft size={18} aria-hidden="true" />
              ) : (
                <ArrowUpRight size={18} aria-hidden="true" />
              )}
            </Link>
            <ActionBannerArt />
          </div>
        )}
      </div>
    </section>
  );
}
