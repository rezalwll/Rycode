import Image from "next/image";
import type { ReactNode } from "react";
import {
  BRAND_MARK_HEIGHT,
  BRAND_MARK_SRC,
  BRAND_MARK_WIDTH,
} from "@/lib/brand-assets";
import styles from "./BrandBanner.module.css";

export function BrandBanner({
  id,
  title,
  description,
  children,
  className,
  heading: Heading = "h2",
  layout,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
  heading?: "h2" | "h3";
  layout?: "split";
}) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      data-closing-banner="standard"
      data-banner-layout={layout}
      className={className ? `${styles.banner} ${className}` : styles.banner}
      aria-labelledby={titleId}
    >
      <div className={styles.copy}>
        <Heading id={titleId}>{title}</Heading>
        <p>{description}</p>
        <div className={styles.actions}>{children}</div>
      </div>
      <div className={styles.art} aria-hidden="true">
        <div className={styles.plate}>
          <Image
            src={BRAND_MARK_SRC}
            alt=""
            width={BRAND_MARK_WIDTH}
            height={BRAND_MARK_HEIGHT}
          />
        </div>
      </div>
    </section>
  );
}
