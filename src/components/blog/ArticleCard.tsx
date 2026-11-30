import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  CalendarDays,
  Clock3,
  Compass,
  Star,
} from "lucide-react";
import type { PublicContent } from "@/server/content";
import { localizedHref, type Locale } from "@/lib/i18n";
import { articleDate } from "@/lib/article";
import styles from "./Journal.module.css";

export function ArticleCard({
  article,
  locale,
  variant,
}: {
  article: PublicContent;
  locale: Locale;
  variant?: "featured" | "row";
}) {
  const fa = locale === "fa";
  const featured = variant === "featured";
  const Heading = featured ? "h2" : "h3";
  const category =
    article.category ||
    article.tags.find((tag) => /\p{Script=Arabic}/u.test(tag) === fa);
  return (
    <article
      data-blog-card
      data-article-id={article.id}
      className={`${styles.card} ${featured ? styles.featureCard : variant === "row" ? styles.rowCard : ""}`}
    >
      <Link
        href={localizedHref("/blog/" + article.slug, locale)}
        className={styles.cardLink}
      >
        <div className={styles.cardImage}>
          {article.image ? (
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              width={960}
              height={600}
              loading={featured ? "eager" : "lazy"}
            />
          ) : (
            <div className={styles.coverFallback} aria-hidden>
              <Compass size={42} />
            </div>
          )}
          {article.sample && (
            <span className={styles.sample}>
              {fa ? "محتوای نمونه" : "Sample content"}
            </span>
          )}
          {!featured && variant !== "row" && (
            <span className={styles.cardArrow} aria-hidden>
              <ArrowUpLeft size={18} />
            </span>
          )}
        </div>
        <div className={styles.cardCopy}>
          {featured ? (
            <span className={styles.featureLabel}>
              <Star size={15} aria-hidden />
              {fa ? "انتخاب سردبیر" : "Editor’s pick"}
            </span>
          ) : (
            <span className={styles.category}>
              {variant === "row" && category
                ? category
                : fa
                  ? "راهنمای کسب‌وکار"
                  : "Business guide"}
            </span>
          )}
          <Heading id={featured ? "featured-title" : undefined}>
            {article.title}
          </Heading>
          <p>{article.summary}</p>
          {featured && (
            <span className={styles.featureAction} aria-hidden>
              {fa ? "مطالعه مقاله" : "Read the article"}
              <ArrowLeft size={16} />
            </span>
          )}
          <div className={styles.cardMeta}>
            <time dateTime={article.publishedAt}>
              {variant && <CalendarDays size={14} aria-hidden />}
              {articleDate(article.publishedAt, locale)}
            </time>
            <span>
              <Clock3 size={13} aria-hidden />
              {article.readingTime.toLocaleString(fa ? "fa-IR" : "en-US")}{" "}
              {fa ? "دقیقه" : "min"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
