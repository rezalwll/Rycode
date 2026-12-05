import Link from "next/link";
import { ActionBannerArt } from "./ActionBannerArt";
import { RichContent } from "./RichContent";
import { ContentCards } from "./ContentCards";
import { ContentToc } from "./ContentToc";
import { DisclosureIcon } from "./DisclosureIcon";
import {
  contentSegments,
  relatedContent,
  contentPath,
  serviceHierarchy,
  type PublicContent,
} from "@/server/content";
import { database, databaseConfigured } from "@/server/db";
import { localizedHref, type Locale } from "@/lib/i18n";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import styles from "./Content.module.css";
import { ArticleDetail } from "@/components/blog/ArticleDetail";
export async function ContentDetail({
  content,
  locale,
  preview = false,
}: {
  content: PublicContent;
  locale: Locale;
  preview?: boolean;
}) {
  if (content.kind === "ARTICLE")
    return (
      <ArticleDetail content={content} locale={locale} preview={preview} />
    );
  const fa = locale === "fa";
  const segment = contentSegments[content.kind];
  const sectionPath = content.kind === "PAGE" ? "/" : "/" + segment;
  const section =
    content.kind === "SERVICE"
      ? fa
        ? "خدمات"
        : "Services"
      : content.kind === "PROJECT"
        ? fa
          ? "پروژه‌ها"
          : "Projects"
        : fa
          ? "رایکد"
          : "RYCODE";
  const [related, hierarchy, faqs] = await Promise.all([
    relatedContent(content, locale),
    serviceHierarchy(content, locale),
    databaseConfigured()
      ? database().faq.findMany({
          where: { scope: `${segment}/${content.slug}`, locale, published: true },
          orderBy: { position: "asc" },
          take: 20,
        })
      : [],
  ]);
  const headings =
    content.kind === "SERVICE"
      ? (content.body.content || []).flatMap((node, index) =>
          node.type === "heading" && Number(node.attrs?.level) === 2
            ? [
                {
                  id: "heading-" + index,
                  title:
                    node.content?.map((child) => child.text || "").join("") ||
                    "",
                },
              ]
            : [],
        )
      : [];
  const projectFacts =
    content.kind === "PROJECT"
      ? [
          {
            label: fa ? "سال اجرا" : "Year",
            value: content.project?.year?.toLocaleString(
              fa ? "fa-IR" : "en-US",
              { useGrouping: false },
            ),
          },
          { label: fa ? "کارفرما" : "Client", value: content.project?.client },
          { label: fa ? "حوزه پروژه" : "Industry", value: content.category },
        ].filter((fact) => fact.value)
      : [];
  const projectGallery = content.project?.gallery ?? [];
  const path = localizedHref(contentPath(content), locale);
  const inquiryHref = localizedHref(
    "/contact?service=" +
      encodeURIComponent(
        content.kind === "SERVICE"
          ? content.slug
          : content.serviceId || content.slug,
      ),
    locale,
  );
  const breadcrumbs = [
    { name: fa ? "خانه" : "Home", path: "/" },
    ...(content.kind === "PAGE" ? [] : [{ name: section, path: sectionPath }]),
    ...(hierarchy.parent
      ? [{ name: hierarchy.parent.title, path: contentPath(hierarchy.parent) }]
      : []),
    { name: content.title, path: contentPath(content) },
  ];
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": content.kind === "SERVICE" ? "Service" : "CreativeWork",
        ...(content.kind === "SERVICE"
          ? {
              serviceType: content.title,
              provider: {
                "@type": "Organization",
                name: "RYCODE",
                url: absoluteUrl(localizedHref("/", locale)),
              },
              ...(hierarchy.parent ? { category: hierarchy.parent.title } : {}),
            }
          : {
              headline: content.title,
              inLanguage: locale,
              datePublished: content.publishedAt,
              dateModified: content.updatedAt,
              author: { "@type": "Organization", name: content.author },
            }),
        name: content.title,
        description: content.summary,
        url: absoluteUrl(path),
        ...(content.image ? { image: absoluteUrl(content.image) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absoluteUrl(localizedHref(item.path, locale)),
        })),
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": absoluteUrl(path) + "#faq",
              inLanguage: locale,
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };
  return (
    <main
      className={
        styles.page +
        (content.kind === "SERVICE" ? " " + styles.servicePage : "") +
        (content.kind === "PROJECT" ? " " + styles.projectPage : "")
      }
    >
      {preview && (
        <p className={styles.preview}>
          پیش‌نمایش خصوصی — این نسخه ممکن است هنوز منتشر نشده باشد
        </p>
      )}
      <nav
        aria-label={fa ? "مسیر صفحه" : "Breadcrumb"}
        className={styles.breadcrumb}
      >
        {breadcrumbs.map((item, index) => (
          <span key={item.path}>
            {index > 0 && <span aria-hidden="true"> / </span>}
            {index === breadcrumbs.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={localizedHref(item.path, locale)}>{item.name}</Link>
            )}
          </span>
        ))}
      </nav>
      <h1>{content.title}</h1>
      <p className={styles.summary}>{content.summary}</p>
      {content.kind === "SERVICE" && (
        <div className={styles.actions}>
          <Link
            data-fill-button
            className={styles.button + " " + styles.primary}
            href={inquiryHref}
          >
            {fa ? "بررسی پروژه و برآورد هزینه" : "Discuss your project"}
            <span aria-hidden="true">{fa ? "↖" : "↗"}</span>
          </Link>
        </div>
      )}
      {content.kind === "PROJECT" ? (
        projectFacts.length > 0 && (
          <dl className={styles.projectFacts}>
            {projectFacts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )
      ) : (
        <div className={styles.meta}>
          <span>{content.author}</span>
          <time dateTime={content.publishedAt}>
            {new Date(content.publishedAt).toLocaleDateString(
              fa ? "fa-IR" : "en-GB",
            )}
          </time>
          {content.category && <span>{content.category}</span>}
          <span>
            {fa ? "زمان مطالعه" : "Reading time"}:{" "}
            {Math.max(
              1,
              Math.ceil(JSON.stringify(content.body).split(/\s+/).length / 220),
            )}{" "}
            {fa ? "دقیقه" : "min"}
          </span>
        </div>
      )}
      {content.image && (
        <img
          src={content.image}
          alt={content.imageAlt}
          className={styles.cover}
          fetchPriority="high"
        />
      )}
      {hierarchy.children.length > 0 && (
        <section
          className={styles.specialties}
          aria-labelledby="specialty-services-title"
        >
          <h2 id="specialty-services-title">
            {fa ? "خدمات تخصصی این بخش" : "Specialist services"}
          </h2>
          <p>
            {fa
              ? "برای شناخت دقیق‌تر امکانات، مراحل و شرایط تحویل، صفحه مرتبط با پروژه‌ات را ببین"
              : "Explore the scope, delivery process and handover for your project."}
          </p>
          <div className={styles.services}>
            {hierarchy.children.map((child) => (
              <Link
                key={child.id}
                className={styles.service}
                href={localizedHref(contentPath(child), locale)}
              >
                <h3>{child.title}</h3>
                <p>{child.summary}</p>
                <span>
                  {fa
                    ? "بررسی جزئیات و شروع همکاری ↖"
                    : "Explore this service ↗"}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className={styles.article}>
        <article>
          {headings.length > 0 && (
            <ContentToc
              headings={headings}
              fa={fa}
              hasFaq={faqs.length > 0}
              mobile
            />
          )}
          <RichContent document={content.body} />
          {projectGallery.length > 0 && (
            <section
              className={styles.projectGallery}
              aria-labelledby="project-gallery-title"
            >
              <h2 id="project-gallery-title">
                {fa ? "تصاویر پروژه" : "Project gallery"}
              </h2>
              {projectGallery.map((image, index) => (
                <img
                  key={image + ":" + index}
                  src={image}
                  alt={
                    fa
                      ? `نمای ${index + 1} از ${content.title}`
                      : `${content.title} — view ${index + 1}`
                  }
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </section>
          )}
        </article>
        <aside
          className={styles.aside}
          data-lenis-prevent
          data-action-banner="quiet"
        >
          <h2>
            {fa ? "درباره پروژه‌ات حرف بزنیم" : "Tell us about your project"}
          </h2>
          <p>
            {fa
              ? "بگو چه مشکلی داری و چه نتیجه‌ای می‌خوای تا گزینه‌های اجرا رو بررسی کنیم"
              : "Describe the problem and the result you want so we can review the available options."}
          </p>
          <Link data-fill-button className={styles.button} href={inquiryHref}>
            {fa ? "شروع همکاری" : "Get started"}{" "}
            <span aria-hidden="true">{fa ? "↖" : "↗"}</span>
          </Link>
          {content.tags.map((tag) => (
            <span key={tag}>#{tag} </span>
          ))}
          {headings.length > 0 && (
            <ContentToc headings={headings} fa={fa} hasFaq={faqs.length > 0} />
          )}
          <ActionBannerArt />
        </aside>
      </div>
      {faqs.length > 0 && (
        <section aria-labelledby="faq">
          <h2 id="faq">
            {fa ? "پرسش‌های متداول" : "Frequently asked questions"}
          </h2>
          {faqs.map((faq) => (
            <details key={faq.id} className={styles.faq} data-public-faq>
              <summary>
                {faq.question}
                <DisclosureIcon />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>
      )}
      {related.length > 0 && (
        <section>
          <h2>{fa ? "مطالب مرتبط" : "Related reading"}</h2>
          <ContentCards items={related} locale={locale} />
        </section>
      )}
      {!preview && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(structured) }}
        />
      )}
    </main>
  );
}
