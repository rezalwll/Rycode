import styles from "./DisclosureIcon.module.css";

export function DisclosureIcon() {
  return (
    <span className={styles.icon} data-disclosure-icon aria-hidden="true">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        focusable="false"
      >
        <line x1="2.5" y1="8" x2="13.5" y2="8" />
        <line className={styles.vertical} x1="8" y1="2.5" x2="8" y2="13.5" />
      </svg>
    </span>
  );
}
