import { trustPoints } from "../../data/content";
import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./TrustBar.module.css";

/** Trust strip under the hero. Claims stay limited to how SDLT works. */
export function TrustBar() {
  return (
    <section className={styles.trust} aria-label="How we work">
      <Container className={styles.inner}>
        <Reveal>
          <p>Powering next-generation products for ambitious teams.</p>
        </Reveal>
        <ul>
          {trustPoints.map((point, index) => (
            <li key={point.label}>
              <Reveal delay={index * 80}>
                <span className={styles.item}>
                  <Icon name={point.icon} />
                  {point.label}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
