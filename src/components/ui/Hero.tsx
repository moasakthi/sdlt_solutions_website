import { Button } from "./Button";
import { Container } from "./Container";
import styles from "./Hero.module.css";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
};

/** Interior page hero on the brand navy field. */
export function Hero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {(primaryCta || secondaryCta) && (
          <div className={styles.actions}>
            {primaryCta ? <Button to={primaryCta.to}>{primaryCta.label}</Button> : null}
            {secondaryCta ? (
              <Button to={secondaryCta.to} variant="secondary" className={styles.secondary}>
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        )}
      </Container>
    </section>
  );
}
