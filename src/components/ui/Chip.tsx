import styles from "./Chip.module.css";

type ChipProps = {
  label: string;
};

/** Small capability label used on service and product panels. */
export function Chip({ label }: ChipProps) {
  return <span className={styles.chip}>{label}</span>;
}
