import Image from "next/image";
import Link from "next/link";
import { MonitorSmartphone, Rocket, ShieldCheck } from "lucide-react";
import { localizedHref, type Locale } from "@/lib/i18n";
import { websiteDesignHeroCopy } from "./website-design-copy";
import styles from "./WebsiteDesignHero.module.css";

const featureIcons = [MonitorSmartphone, ShieldCheck, Rocket] as const;

export function WebsiteDesignHero({
  locale,
  inquiryHref,
  secondaryHref,
}: {
  locale: Locale;
  inquiryHref: string;
  secondaryHref: string;
}) {
  const copy = websiteDesignHeroCopy[locale];

  return (
    <section
      className={styles.hero}
      aria-labelledby="website-title"
      dir={locale === "fa" ? "rtl" : "ltr"}
    >
      <div className={styles.layout}>
        <div className={styles.copy}>
          <Link
            className={styles.back}
            href={localizedHref("/services", locale)}
            data-secondary-action="back"
          >
            {copy.back}
          </Link>
          <h1 className={styles.title} id="website-title">
            <span>{copy.titleStart}</span>{" "}
            <span className={styles.titleAccent}>{copy.titleEnd}</span>
          </h1>
          <p className={styles.lead}>{copy.subtitle}</p>
          <p className={styles.description}>{copy.description}</p>
          <div className={styles.actions}>
            <Link href={inquiryHref} data-fill-button>
              {copy.primary}
            </Link>
            <a href={secondaryHref} data-secondary-action>
              {copy.secondary}
            </a>
          </div>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.imageFrame}>
            <Image
              src="/brand/website-design/hero-background.webp"
              alt=""
              fill
              unoptimized
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>
        <ul className={styles.features} role="list">
          {copy.features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <li key={feature}>
                <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                {feature}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
