import styles from "./PageLoader.module.css";

/** Fallback shown while a lazy route chunk is loading. */
export function PageLoader() {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      Loading page…
    </div>
  );
}
