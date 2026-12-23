import styles from "./Wordmark.module.css";

type WordmarkProps = {
  compact?: boolean;
};

/** SDLT monogram plus Solutions wordmark. */
export function Wordmark({ compact = false }: WordmarkProps) {
  return (
    <span className={styles.wordmark}>
      <span className={styles.monogram}>SDLT</span>
      {compact ? null : <span className={styles.solutions}>Solutions</span>}
    </span>
  );
}
