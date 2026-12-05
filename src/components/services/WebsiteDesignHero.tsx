import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
} from "lucide-react";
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
  const rtl = locale === "fa";
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  return (
    <section
      className={styles.hero}
      aria-labelledby="website-title"
      dir={rtl ? "rtl" : "ltr"}
    >
      <div className={styles.backdrop} aria-hidden="true">
        <Image
          src="/brand/website-design/hero-background.webp"
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 58vw"
          fetchPriority="high"
          loading="eager"
        />
      </div>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <Link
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
          <ul className={styles.features} role="list">
            {copy.features.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <li key={feature}>
                  <span className={styles.featureIcon}>
                    <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              );
            })}
          </ul>
          <div className={styles.actions}>
            <Link href={inquiryHref} data-fill-button>
              {copy.primary} <Arrow size={19} aria-hidden="true" />
            </Link>
            <a href={secondaryHref} data-secondary-action>
              {copy.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
