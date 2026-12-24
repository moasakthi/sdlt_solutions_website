import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import styles from "./Section.module.css";

type SectionProps = {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  tone?: "default" | "navy" | "surface";
  id?: string;
};

/** Standard page section with optional heading block. */
export function Section({
  children,
  eyebrow,
  title,
  description,
  tone = "default",
  id,
}: SectionProps) {
  return (
    <section id={id} className={[styles.section, styles[tone]].join(" ")}>
      <Container>
        {(eyebrow || title || description) && (
          <Reveal>
            <header className={styles.header}>
              {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
              {title ? <h2 className={styles.title}>{title}</h2> : null}
              {description ? <p className={styles.description}>{description}</p> : null}
            </header>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
