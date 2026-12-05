import {
  ArrowLeft,
  BellRing,
  Bot,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  CodeXml,
  FileSpreadsheet,
  Link2,
  MessageSquareText,
  PackageOpen,
  Send,
  ShieldCheck,
  ShoppingCart,
  Workflow,
  Zap,
} from "lucide-react";
import { ContactForm, FormField, FormSubmit } from "@/components/ContactForm";
import { automationServiceId } from "@/lib/service-routes";
import { AutomationDemo, AutomationQuestions } from "./AutomationInteractions";
import { automationProcess, automationServices } from "./automation-copy";
import styles from "./AutomationServicePage.module.css";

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

const orderOutputs = [
  { title: "ثبت در حسابداری", icon: FileSpreadsheet },
  { title: "به‌روزرسانی انبار", icon: PackageOpen },
  { title: "پیامک به مشتری", icon: MessageSquareText },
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

const processNumber = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
});

export function AutomationServicePage() {
  return (
    <main className={styles.page} data-automation-page dir="rtl">
      <header className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1>
              ربات‌ها و <span>خودکارسازی کارها</span>
            </h1>
            <p>
              ثبت سفارش، ارسال پیامک و جابه‌جایی اطلاعات بین فروشگاه، حسابداری و
              فایل‌ها رو بسپار به سیستمی که خودش انجامشون می‌ده.
            </p>
            <div className={styles.actions}>
              <a href="#automation-inquiry" data-fill-button>
                درخواست بررسی پروژه
              </a>
              <a href="#automation-services" data-secondary-action>
                امکانات رو ببین
              </a>
            </div>
          </div>

          <figure className={styles.preview}>
            <figcaption>
              <Workflow size={19} aria-hidden="true" />
              گردش یک سفارش فروشگاه
            </figcaption>
            <div className={styles.previewFlow}>
              <div className={styles.previewNode}>
                <ShoppingCart size={23} aria-hidden="true" />
                <span>سفارش جدید</span>
              </div>
              <ArrowLeft
                className={styles.previewArrow}
                size={16}
                aria-hidden="true"
              />
              <div className={`${styles.previewNode} ${styles.previewAction}`}>
                <Zap size={23} aria-hidden="true" />
                <span>پردازش</span>
              </div>
              <ArrowLeft
                className={styles.previewArrow}
                size={16}
                aria-hidden="true"
              />
              <ul className={styles.previewOutputs} role="list">
                {orderOutputs.map(({ title, icon: Icon }) => (
                  <li key={title}>
                    <Icon size={16} aria-hidden="true" />
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          </figure>
        </div>
      </header>

      <section
        id="automation-services"
        className={styles.section}
        aria-labelledby="automation-services-title"
      >
        <header className={styles.sectionHeading}>
          <h2 id="automation-services-title">
            چه کارهایی رو می‌تونیم خودکار کنیم؟
          </h2>
          <p>
            از یک ربات تلگرام تا اتصال سفارش‌ها به انبار و حسابداری. جزئیات هر
            راه‌حل رو همین‌جا ببین.
          </p>
        </header>
        <div className={styles.services}>
          {automationServices.map(
            (
              { id, title, intro, items, input, output, tools, condition },
              index,
            ) => {
              const Icon = serviceIcons[index];
              return (
                <article
                  id={`automation-${id}`}
                  className={styles.service}
                  key={id}
                >
                  <div className={styles.serviceHeading}>
                    <span className={styles.icon}>
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <div className={styles.serviceCopy}>
                      <h3>{title}</h3>
                      <p>{intro}</p>
                    </div>
                  </div>
                  <details className={styles.serviceDetails}>
                    <summary>
                      امکانات و جزئیات<span className="sr-only"> {title}</span>
                      <ChevronDown size={17} aria-hidden="true" />
                    </summary>
                    <div className={styles.serviceBody}>
                      <ul className={styles.serviceList} role="list">
                        {items.map((item) => (
                          <li key={item}>
                            <Check size={16} aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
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
                    </div>
                  </details>
                </article>
              );
            },
          )}
        </div>
      </section>

      <section
        id="automation-examples"
        className={`${styles.section} ${styles.example}`}
        aria-labelledby="automation-examples-title"
      >
        <header className={styles.sectionHeading}>
          <h2 id="automation-examples-title">
            یک جریان خودکار چطور کار می‌کنه؟
          </h2>
          <p>یکی از کارها رو انتخاب کن تا ورودی و نتیجهٔ هر مسیر رو ببینی.</p>
        </header>
        <AutomationDemo />
      </section>

      <section
        id="automation-process"
        className={styles.section}
        aria-labelledby="automation-process-title"
      >
        <header className={styles.sectionHeading}>
          <h2 id="automation-process-title">از شناخت کار تا راه‌اندازی</h2>
          <p>از کاری شروع می‌کنیم که بیشتر وقتت رو می‌گیره.</p>
        </header>
        <ol className={styles.steps} role="list">
          {automationProcess.map(([title, description], index) => (
            <li key={title}>
              <span className={styles.stepNumber} aria-hidden="true">
                {processNumber.format(index + 1)}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.decisions}>
          {decisions.map(([title, description, Icon]) => (
            <article key={title}>
              <Icon size={20} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="automation-questions"
        className={`${styles.section} ${styles.questions}`}
        aria-labelledby="automation-questions-title"
      >
        <header className={styles.sectionHeading}>
          <h2 id="automation-questions-title">سؤال‌های متداول</h2>
          <p>
            هزینه به مراحل، اتصال‌ها، امکانات پنل و شرایط نگهداری بستگی داره.
            هزینهٔ سرویس‌هایی مثل پیامک یا میزبانی جدا مشخص می‌شه.
          </p>
        </header>
        <div className={styles.questionBody}>
          <AutomationQuestions />
        </div>
      </section>

      <section
        id="automation-inquiry"
        className={`${styles.section} ${styles.inquiry}`}
        aria-labelledby="automation-inquiry-title"
      >
        <header className={styles.inquiryIntro}>
          <span className={styles.icon}>
            <MessageSquareText size={23} aria-hidden="true" />
          </span>
          <h2 id="automation-inquiry-title">کدوم کار رو می‌خوای خودکار کنی؟</h2>
          <p>
            بگو الان این کار رو چطور انجام می‌دی و چه نتیجه‌ای می‌خوای. برای
            بررسی راه‌حل و برآورد زمان باهات تماس می‌گیریم.
          </p>
        </header>
        <ContactForm
          className={styles.form}
          aria-labelledby="automation-inquiry-title"
          messageContext={{ field: "Collaboration", label: "نوع همکاری" }}
        >
          <input type="hidden" name="Service" value={automationServiceId} />
          <label className={styles.projectField}>
            توضیح پروژه
            <FormField
              as="textarea"
              name="Message"
              placeholder="مثلاً می‌خوام سفارش‌های فروشگاه خودکار در حسابداری ثبت بشن"
              rows={3}
              required
              minLength={10}
              maxLength={3000}
            />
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
          <label>
            نوع همکاری
            <FormField as="select" name="Collaboration">
              <option value="پروژه‌ای">پروژه‌ای</option>
              <option value="مستمر">مستمر</option>
              <option value="نیاز به مشاوره">نیاز به مشاوره</option>
            </FormField>
          </label>
          <FormSubmit type="submit">ارسال درخواست</FormSubmit>
        </ContactForm>
      </section>
    </main>
  );
}
