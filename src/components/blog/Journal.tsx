import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  ChartNoAxesCombined,
  Compass,
  Grid2X2,
  Layers3,
  LifeBuoy,
  Monitor,
  Search,
  Send,
  Tag,
  Wrench,
  X,
} from "lucide-react";
import { BRAND_MARK_SRC } from "@/lib/brand-assets";
import { services } from "@/content/services";
import { blogListing } from "@/server/blog";
import { getTranslations } from "@/lib/i18n-server";
import { listingHref, type ListingSearchParams } from "@/lib/listing-params";
import { ArticleCard } from "./ArticleCard";
import styles from "./Journal.module.css";

const topicDesign = {
  build: { fa: "طراحی سایت", en: "Web design", icon: Monitor },
  grow: { fa: "سئو و رشد", en: "SEO & growth", icon: ChartNoAxesCombined },
  software: { fa: "نرم‌افزار اختصاصی", en: "Custom software", icon: Layers3 },
  rescue: { fa: "بازطراحی و رفع باگ", en: "Redesign & repairs", icon: Wrench },
  connect: { fa: "خودکارسازی", en: "Automation", icon: Bot },
  data: {
    fa: "داده و داشبورد",
    en: "Data & dashboards",
    icon: ChartNoAxesCombined,
  },
  continue: { fa: "پشتیبانی", en: "Maintenance", icon: LifeBuoy },
} satisfies Record<string, { fa: string; en: string; icon: typeof Tag }>;

export async function Journal({
  searchParams,
}: {
  searchParams: ListingSearchParams;
}) {
  const { locale, href } = await getTranslations();
  const fa = locale === "fa";
  const { items, total, featured, filters, categories, tags } =
    await blogListing(locale, searchParams);
  const filtered = Boolean(filters.q || filters.category);
  const pages = Math.max(1, Math.ceil(total / 12));
  if (filters.page > pages)
    redirect(href(listingHref("ARTICLE", pages, filters)) + "#articles");
  const localizedTags = tags.filter(
    (tag) => /\p{Script=Arabic}/u.test(tag) === fa,
  );
  const availableTags = localizedTags.length ? localizedTags : tags;
  const serviceTags = services.map(({ title }) => title[locale]);
  const tagTopics = [
    ...serviceTags.filter((tag) => availableTags.includes(tag)),
    ...availableTags.filter((tag) => !serviceTags.includes(tag)),
  ].map((tag) => {
    const service = services.find(({ title }) => title[locale] === tag);
    const design =
      service && topicDesign[service.id as keyof typeof topicDesign];
    return {
      value: tag,
      label: design ? design[locale] : tag,
      Icon: design ? design.icon : Tag,
    };
  });
  const topics = categories.length
    ? categories.map((category) => ({
        value: category,
        label: category,
        Icon: Tag,
      }))
    : tagTopics;
  const currentTopic = categories.length ? filters.category : filters.q;
  const blogHref = href("/blog");
  const articlesHref = blogHref + "#articles";
  const [feature, ...moreFeatured] = featured;
  const moreReading = moreFeatured.length ? moreFeatured : items.slice(0, 3);
  return (
    <main
      className={`${styles.journal} ${styles.listing}`}
      dir={fa ? "rtl" : "ltr"}
    >
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.heroLabel}>
            {fa ? "بلاگ رایکد" : "RYCODE journal"}
          </span>
          <h1>
            {fa
              ? "راهنماهای طراحی سایت، نرم‌افزار و رشد کسب‌وکار"
              : "Guides to websites, software and business growth"}
          </h1>
          <p>
            {fa
              ? "راهنماهایی برای انتخاب آگاهانه سایت، نرم‌افزار و مسیر رشد کسب‌وکار؛ از مقایسه راه‌حل‌ها تا هزینه و نگهداری"
              : "Practical guides to choosing a website, business software or SEO service. Compare requirements, costs and maintenance options."}
          </p>
          <form
            key={filters.q + filters.category}
            action={articlesHref}
            className={styles.search}
            role="search"
          >
            <input
              type="search"
              name="q"
              defaultValue={filters.q}
              maxLength={100}
              aria-label={fa ? "جست‌وجو در راهنماها" : "Search guides"}
              placeholder={
                fa ? "دنبال چه مطلبی هستی؟" : "What are you looking for?"
              }
            />
            {filters.category && (
              <input type="hidden" name="category" value={filters.category} />
            )}
            <button type="submit" aria-label={fa ? "جست‌وجو" : "Search"}>
              <Search size={19} aria-hidden />
            </button>
          </form>
        </div>
        <figure className={styles.heroVisual}>
          <img
            src="/brand/channel-services/hero-workspace.webp"
            alt=""
            width={1440}
            height={960}
            fetchPriority="high"
          />
        </figure>
      </header>
      {topics.length > 0 && (
        <nav
          id="journal-topics"
          className={styles.categories}
          aria-label={fa ? "موضوعات بلاگ" : "Journal topics"}
        >
          <Link
            href={articlesHref}
            aria-current={!filtered ? "true" : undefined}
          >
            <Grid2X2 size={23} aria-hidden />
            {fa ? "همه مطالب" : "All articles"}
          </Link>
          {topics.slice(0, 5).map(({ value, label, Icon }) => {
            const topicQuery = new URLSearchParams({
              [categories.length ? "category" : "q"]: value,
            });
            return (
              <Link
                key={value}
                href={`${blogHref}?${topicQuery}#articles`}
                aria-current={value === currentTopic ? "true" : undefined}
              >
                <Icon size={23} aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>
      )}
      {feature && (
        <section className={styles.featured} aria-labelledby="featured-title">
          <ArticleCard article={feature} locale={locale} variant="featured" />
        </section>
      )}
      <div className={styles.listingColumns}>
        <section
          className={styles.section}
          id="articles"
          aria-labelledby="all-articles-title"
        >
          <div className={styles.sectionHeading}>
            <div>
              <h2 id="all-articles-title">
                {filtered
                  ? fa
                    ? "نتیجه جست‌وجو"
                    : "Search results"
                  : fa
                    ? "جدیدترین مقاله‌ها"
                    : "Latest articles"}
              </h2>
            </div>
            <span aria-live="polite">
              {total.toLocaleString(fa ? "fa-IR" : "en-US")}{" "}
              {fa ? "مقاله" : "articles"}
            </span>
          </div>
          {filtered && (
            <div className={styles.activeFilters}>
              <span>
                {[
                  filters.q && `${fa ? "جست‌وجو" : "Search"}: ${filters.q}`,
                  filters.category,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
              <Link href={articlesHref}>
                <X size={14} aria-hidden />
                {fa ? "پاک‌کردن فیلترها" : "Clear filters"}
              </Link>
            </div>
          )}
          {items.length ? (
            <div className={styles.articleRows}>
              {items.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  locale={locale}
                  variant="row"
                />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <Search size={32} aria-hidden />
              <h3>{fa ? "مقاله‌ای پیدا نشد" : "No articles found"}</h3>
              <p>
                {fa
                  ? "عبارت کوتاه‌تری جست‌وجو کن یا همه مقاله‌ها را ببین"
                  : "Try a shorter search or browse all articles."}
              </p>
              <Link data-secondary-action href={articlesHref}>
                {fa ? "دیدن همه مقالات" : "View all articles"}
              </Link>
            </div>
          )}
          {(pages > 1 || filters.page > 1) && (
            <nav
              className={styles.pagination}
              aria-label={fa ? "صفحه‌بندی مقالات" : "Article pagination"}
            >
              {filters.page > 1 ? (
                <Link
                  data-fill-button
                  rel="prev"
                  href={
                    href(listingHref("ARTICLE", filters.page - 1, filters)) +
                    "#articles"
                  }
                >
                  {fa ? "صفحه قبل" : "Previous"}
                </Link>
              ) : (
                <span />
              )}
              <span>
                {fa ? "صفحه" : "Page"}{" "}
                {filters.page.toLocaleString(fa ? "fa-IR" : "en-US")}{" "}
                {fa ? "از" : "of"}{" "}
                {pages.toLocaleString(fa ? "fa-IR" : "en-US")}
              </span>
              {filters.page < pages ? (
                <Link
                  data-fill-button
                  rel="next"
                  href={
                    href(listingHref("ARTICLE", filters.page + 1, filters)) +
                    "#articles"
                  }
                >
                  {fa ? "صفحه بعد" : "Next"}
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </section>
        <aside
          className={styles.sidebar}
          aria-label={fa ? "راهنمای بلاگ" : "Journal guide"}
        >
          {topics.length > 0 && (
            <div className={`${styles.sidePanel} ${styles.topicPrompt}`}>
              <Send
                className={styles.promptIcon}
                size={42}
                strokeWidth={1.5}
                aria-hidden
              />
              <h2>
                {fa ? "دنبال یک موضوع خاصی؟" : "Looking for a specific topic?"}
              </h2>
              <p>
                {fa
                  ? "مقاله‌های رایکد رو بر اساس موضوع مرور کن."
                  : "Browse the RYCODE guides by topic."}
              </p>
              <Link href="#journal-topics">
                {fa ? "دیدن موضوعات" : "Browse topics"}
                <ArrowLeft size={16} aria-hidden />
              </Link>
            </div>
          )}
          {moreReading.length > 0 && (
            <div className={styles.sidePanel}>
              <h2>
                <Compass size={20} aria-hidden />
                {fa ? "برای مطالعه بیشتر" : "More to read"}
              </h2>
              <ul className={styles.readingList}>
                {moreReading.map((article) => (
                  <li key={article.id}>
                    <Link href={href("/blog/" + article.slug)}>
                      {article.image ? (
                        <img
                          src={article.image}
                          width={52}
                          height={46}
                          alt=""
                          loading="lazy"
                        />
                      ) : (
                        <span className={styles.readingIcon}>
                          <Layers3 size={18} aria-hidden />
                        </span>
                      )}
                      <span>{article.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tagTopics.length > 0 && (
            <div className={styles.sidePanel}>
              <h2>
                <Tag size={20} aria-hidden />
                {fa ? "برچسب‌ها" : "Tags"}
              </h2>
              <ul className={styles.tagList}>
                {tagTopics.map(({ value, label }) => (
                  <li key={value}>
                    <Link
                      href={`${blogHref}?${new URLSearchParams({ q: value })}#articles`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
      <section className={styles.closing} aria-labelledby="journal-suggestion">
        <div>
          <h2 id="journal-suggestion">
            {fa ? "موضوع خاصی توی ذهنته؟" : "Have a topic in mind?"}
          </h2>
          <p>
            {fa
              ? "بگو دوست داری در بلاگ رایکد درباره چه چیزی بخونی."
              : "Tell us what you’d like to read about in the RYCODE journal."}
          </p>
        </div>
        <Link href={href("/contact")} className={styles.closingAction}>
          {fa ? "پیشنهاد موضوع" : "Suggest a topic"}
          <ArrowLeft size={17} aria-hidden />
        </Link>
        <div className={styles.closingArt} aria-hidden>
          <img src={BRAND_MARK_SRC} alt="" width={48} height={60} />
        </div>
      </section>
    </main>
  );
}
