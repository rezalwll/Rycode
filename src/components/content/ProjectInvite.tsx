import { ArrowRight, Layers3 } from "lucide-react";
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
  tone?: "light" | "blue";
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
          <Link className={styles.primary} href={primary.href}>
            {primary.label}
            <ArrowRight className={styles.arrow} size={17} aria-hidden="true" />
          </Link>
          <Link className={styles.secondary} href={secondary.href}>
            {secondary.label}
            <Layers3 size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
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
    </section>
  );
}
