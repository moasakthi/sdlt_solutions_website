import styles from "./Chip.module.css";

type ChipProps = {
  label: string;
};

/** Small capability label used on service panels. */
export function Chip({ label }: ChipProps) {
  return <span className={styles.chip}>{label}</span>;
}
