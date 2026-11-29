import Image from "next/image";
import Link from "next/link";
import {
  BRAND_MARK_HEIGHT,
  BRAND_MARK_SRC,
  BRAND_MARK_WIDTH,
} from "@/lib/brand-assets";
import styles from "./ProjectInvite.module.css";

type InviteLink = { href: string; label: string };

export function ProjectInvite({
  id,
  title,
  description,
  primary,
  secondary,
  tone = "light",
}: {
  id: string;
  title: string;
  description: string;
  primary: InviteLink;
  secondary: InviteLink;
  tone?: "light" | "paper";
}) {
  return (
    <section
      className={styles.banner}
      aria-labelledby={id}
      data-project-invite={tone}
      data-closing-banner="standard"
    >
      <div className={styles.body}>
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
        <div className={styles.actions}>
          <Link data-fill-button href={primary.href}>
            {primary.label}
          </Link>
          <Link data-secondary-action href={secondary.href}>
            {secondary.label}
          </Link>
        </div>
      </div>
      {tone === "paper" ? (
        <div className={styles.conversation} aria-hidden="true">
          <span className={styles.message} />
          <span className={styles.reply} />
        </div>
      ) : (
        <div className={styles.art} aria-hidden="true">
          <span className={styles.orbit} />
          <span className={styles.tile}>
            <Image
              src={BRAND_MARK_SRC}
              alt=""
              width={BRAND_MARK_WIDTH}
              height={BRAND_MARK_HEIGHT}
            />
          </span>
        </div>
      )}
    </section>
  );
}
