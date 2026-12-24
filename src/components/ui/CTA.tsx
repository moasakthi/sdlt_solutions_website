import { Button } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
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
        <Reveal>
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <Button to={primaryTo}>{primaryLabel}</Button>
        </Reveal>
      </Container>
    </section>
  );
}
