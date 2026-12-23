import { Button } from "./Button";
import { Container } from "./Container";
import styles from "./CTA.module.css";

type CTAProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
};

/** Closing call-to-action band used across marketing pages. */
export function CTA({ title, description, primaryLabel, primaryTo }: CTAProps) {
  return (
    <section className={styles.cta}>
      <Container className={styles.inner}>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Button to={primaryTo}>{primaryLabel}</Button>
      </Container>
    </section>
  );
}
