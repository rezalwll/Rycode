import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  BellRing,
  Bot,
  ChartNoAxesCombined,
  Check,
  ClipboardCheck,
  CodeXml,
  FileSpreadsheet,
  LayoutGrid,
  Layers3,
  Link2,
  ListChecks,
  PackageOpen,
  Rocket,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Workflow,
  Wrench,
} from "lucide-react";
import { ContactForm, FormField, FormSubmit } from "@/components/ContactForm";
import { automationServiceId } from "@/lib/service-routes";
import { lookupContent } from "@/server/content";
import { AutomationDemo, AutomationQuestions } from "./AutomationInteractions";
import { automationTemplateImages } from "./automation-template-images";
import { automationProcess, automationServices } from "./automation-copy";
import styles from "./AutomationServicePage.module.css";

const artPath = "/brand/services/automation";
const serviceIcons = [
  Send,
  BellRing,
  ShoppingCart,
  Link2,
  FileSpreadsheet,
  Workflow,
  ChartNoAxesCombined,
  CodeXml,
];
const processIcons = [
  Search,
  ListChecks,
  Settings2,
  Workflow,
  ClipboardCheck,
  Rocket,
];
const shortcuts = [
  { href: "/services/software", title: "نرم‌افزار اختصاصی", icon: Settings2 },
  { href: "/services/support", title: "پشتیبانی و توسعه مستمر", icon: Rocket },
  { href: "/services/rescue", title: "رفع باگ و توسعه پروژه‌ها", icon: Wrench },
  {
    href: "#automation-services",
    title: "ربات‌ها و خودکارسازی",
    icon: Layers3,
  },
  { href: "/work", title: "مشاهده نمونه‌کارهای رایکد", icon: LayoutGrid },
];
const related = [
  ["/services/telegram-bot-development", "ربات تلگرام"],
  ["#automation-notifications", "اطلاع‌رسانی خودکار"],
  ["/services/data-tools", "ابزارهای اکسل و داده"],
  ["#automation-integrations", "اتصال سیستم‌ها"],
  ["/services/software", "نرم‌افزار اختصاصی"],
  ["/services/build", "طراحی سایت و فروشگاه"],
];
const decisions = [
  [
    "ربات تلگرام یا پنل وب؟",
    "ربات برای ثبت و پیگیری سریع مناسبه. پنل برای کار روزانه با جدول‌ها، گزارش‌ها و دسترسی کارکنان جا داره.",
    Bot,
  ],
  [
    "ابزار آماده یا اختصاصی؟",
    "ابزارهای آماده رو بررسی می‌کنیم. برای فرآیند خاص یا اتصال به نرم‌افزار داخلی، می‌تونیم ابزار اختصاصی بسازیم.",
    PackageOpen,
  ],
  [
    "اطلاعات و دسترسی‌ها",
    "دسترسی‌های لازم رو مشخص می‌کنیم و برای کارهای حساس می‌تونیم تأیید انسانی و ثبت خطا داشته باشیم.",
    ShieldCheck,
  ],
] as const;

export async function AutomationServicePage() {
  const { content: telegram } = await lookupContent(
    "SERVICE",
    "telegram-bot-development",
    "fa",
  );

  return (
    <main className={styles.page} data-automation-page dir="rtl">
      <header className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1>
              ربات‌ها و<br />
              خودکارسازی کارها
            </h1>
            <p>
              ثبت سفارش، ارسال پیامک و جابه‌جایی اطلاعات بین فروشگاه، حسابداری و
              فایل‌ها رو بسپار به سیستمی که خودش انجامشون می‌ده.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.primary}
                href="#automation-inquiry"
                data-fill-button
              >
                درباره کار توضیح می‌دم
              </a>
              <Link className={styles.secondary} href="/services">
                همه خدمات رایکد <ArrowLeft size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Image
            className={styles.heroArt}
            src={`${artPath}/hero-dashboard.webp`}
            alt=""
            width={960}
            height={720}
            sizes="(max-width: 640px) 90vw, (max-width: 1100px) 46vw, 580px"
            preload
          />
        </div>
        <nav
          className={styles.shortcuts}
          aria-label="دسترسی به خدمات و نمونه‌کارهای رایکد"
        >
          {shortcuts.map(({ href, title, icon: Icon }) => (
            <Link key={href} href={href}>
              <span className={styles.icon}>
                <Icon size={23} aria-hidden="true" />
              </span>
              {title}
            </Link>
          ))}
        </nav>
      </header>

      <section
        id="automation-services"
        className={styles.servicesSection}
        aria-labelledby="automation-services-title"
      >
        <div className={styles.sectionHeading}>
          <h2 id="automation-services-title">
            چه ابزارهایی می‌تونیم بسازیم<span>؟</span>
          </h2>
          <p>
            از یک ربات تلگرام تا فرآیندی که سفارش، انبار و حسابداری رو به هم وصل
            می‌کنه. راه‌حل رو متناسب با نیاز و ابزارهای فعلی‌ت طراحی می‌کنیم.
          </p>
        </div>
        <div className={styles.services}>
          {automationServices.map(
            (
              { id, title, intro, items, input, output, tools, condition },
              index,
            ) => {
              const Icon = serviceIcons[index];
              const detailHref =
                id === "telegram" && telegram
                  ? `/services/${telegram.slug}`
                  : id === "spreadsheets"
                    ? "/services/data-tools"
                    : undefined;
              return (
                <article
                  id={`automation-${id}`}
                  className={styles.service}
                  key={id}
                >
                  <span className={styles.serviceIcon}>
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <div className={styles.serviceCopy}>
                    <h3>{title}</h3>
                    <p>{intro}</p>
                  </div>
                  <ul className={styles.serviceList} role="list">
                    {items.map((item) => (
                      <li key={item}>
                        <Check size={16} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.servicePhoto}>
                    <Image
                      src={automationTemplateImages[index]}
                      alt=""
                      fill
                      sizes="(max-width: 620px) 90vw, (max-width: 950px) 42vw, 330px"
                    />
                  </div>
                  <details className={styles.serviceDetails}>
                    <summary aria-label={`جزئیات ${title}`}>
                      <ArrowDownLeft size={17} aria-hidden="true" />
                    </summary>
                    <dl>
                      <div>
                        <dt>ورودی</dt>
                        <dd>{input}</dd>
                      </div>
                      <div>
                        <dt>خروجی</dt>
                        <dd>{output}</dd>
                      </div>
                      <div>
                        <dt>ابزارها</dt>
                        <dd>{tools}</dd>
                      </div>
                    </dl>
                    <p>{condition}</p>
                    {detailHref && (
                      <Link className={styles.textLink} href={detailHref}>
                        مطالعه بیشتر{" "}
                        <ArrowUpLeft size={15} aria-hidden="true" />
                      </Link>
                    )}
                  </details>
                </article>
              );
            },
          )}
        </div>
      </section>

      <section
        id="automation-inquiry"
        className={styles.inquiry}
        aria-labelledby="automation-inquiry-title"
        data-action-banner="quiet"
      >
        <div className={styles.inquiryIntro}>
          <Image
            className={styles.inquiryArt}
            src={`${artPath}/inquiry-checklist.webp`}
            alt=""
            width={440}
            height={440}
            sizes="(max-width: 640px) 125px, 172px"
          />
          <div>
            <h2 id="automation-inquiry-title">
              یک توافق، <span>شروع کار مرتب</span>
            </h2>
            <p>
              کوتاه بگو الان این کار رو چطور انجام می‌دی و چه نتیجه‌ای می‌خوای.
              برای بررسی مسیر و زمان‌بندی باهات تماس می‌گیریم.
            </p>
          </div>
        </div>
        <ContactForm
          className={styles.form}
          messageContext={{ field: "Collaboration", label: "نوع همکاری" }}
        >
          <input type="hidden" name="Service" value={automationServiceId} />
          <label className={styles.projectField}>
            عنوان و توضیح پروژه
            <FormField
              as="input"
              name="Message"
              placeholder="مثلاً ثبت خودکار سفارش‌های فروشگاه در حسابداری"
              required
              minLength={10}
              maxLength={3000}
            />
          </label>
          <label>
            نوع همکاری
            <FormField as="select" name="Collaboration">
              <option value="پروژه‌ای">پروژه‌ای</option>
              <option value="مستمر">مستمر</option>
              <option value="نیاز به مشاوره">نیاز به مشاوره</option>
            </FormField>
          </label>
          <label>
            نام شما
            <FormField
              as="input"
              name="Name"
              autoComplete="name"
              required
              maxLength={160}
            />
          </label>
          <label>
            شماره تماس
            <FormField
              as="input"
              name="Phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={40}
            />
          </label>
          <FormSubmit type="submit" className={styles.primary}>
            ارسال درخواست
          </FormSubmit>
        </ContactForm>
      </section>

      <section
        id="automation-process"
        className={styles.workflow}
        aria-labelledby="automation-process-title"
      >
        <header className={styles.workflowHeading}>
          <h2 id="automation-process-title">
            از همون کاری شروع کنیم
            <br />
            <span>که بیشتر وقتت رو می‌گیره</span>
          </h2>
          <p>
            کارهای تکراری رو مرحله‌به‌مرحله خودکار می‌کنیم تا وقت بیشتری برای
            کارهای مهم‌تر کسب‌وکارت داشته باشی.
          </p>
        </header>
        <div className={styles.steps}>
          {automationProcess.map(([title, description], index) => {
            const Icon = processIcons[index];
            return (
              <article key={title}>
                <span className={styles.icon}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            );
          })}
          {decisions.map(([title, description, Icon]) => (
            <article key={title}>
              <span className={styles.icon}>
                <Icon size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <section
          id="automation-examples"
          className={styles.example}
          aria-labelledby="automation-examples-title"
        >
          <h3 id="automation-examples-title">نمونه یک جریان خودکار</h3>
          <AutomationDemo />
        </section>
      </section>

      <section
        id="automation-questions"
        className={styles.questions}
        aria-labelledby="automation-questions-title"
      >
        <div className={styles.questionsGrid}>
          <div>
            <h2 id="automation-questions-title">
              هزینه، دسترسی‌ها و <span>سؤال‌های رایج</span>
            </h2>
            <p>
              هزینه به مراحل، اتصال‌ها، امکانات پنل و شرایط نگهداری بستگی داره.
              هزینه سرویس‌هایی مثل پیامک یا میزبانی جدا مشخص می‌شه.
            </p>
            <AutomationQuestions />
          </div>
          <Image
            className={styles.questionsArt}
            src={`${artPath}/faq-bubbles.webp`}
            alt=""
            width={580}
            height={580}
            sizes="(max-width: 640px) 130px, 320px"
          />
        </div>
        <nav className={styles.related} aria-label="خدمات مرتبط با خودکارسازی">
          <strong>خدمات مرتبط</strong>
          <ul role="list">
            {related
              .filter(
                ([href]) =>
                  telegram || href !== "/services/telegram-bot-development",
              )
              .map(([href, title]) => (
                <li key={href}>
                  <Link href={href}>{title}</Link>
                </li>
              ))}
          </ul>
          <Link href="/services" className={styles.textLink}>
            مشاهده همه خدمات <ArrowLeft size={15} aria-hidden="true" />
          </Link>
        </nav>
      </section>
    </main>
  );
}
