import Image from "next/image";
import Link from "next/link";
import styles from "./SoftwareServiceClosing.module.css";

export function SoftwareServiceClosing({
  inquiryHref,
}: {
  inquiryHref: string;
}) {
  return (
    <div className={styles.closing}>
      <section
        className={styles.banner}
        id="software-contact"
        aria-labelledby="software-contact-title"
        data-closing-banner="standard"
      >
        <div className={styles.copy}>
          <h2 id="software-contact-title">
            ایده‌ات رو بگو تا راه ساختنش رو پیدا کنیم
          </h2>
          <p>
            بگو نرم‌افزار قراره چه کاری انجام بده و چه کسانی ازش استفاده می‌کنن.
          </p>
          <Link data-fill-button className={styles.action} href={inquiryHref}>
            گفت‌وگو درباره پروژه
          </Link>
        </div>
        <div className={styles.art} aria-hidden="true">
          <Image
            src="/brand/project-rescue/hero-code-desk.webp"
            alt=""
            fill
            sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1000px) 43vw, 415px"
          />
        </div>
      </section>
    </div>
  );
}
