import { techniques } from "../../data/content";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./TechniqueGrid.module.css";

/** Technique cards that explain how SDLT actually delivers the work. */
export function TechniqueGrid() {
  return (
    <div className={styles.grid}>
      {techniques.map((item, index) => (
        <Reveal key={item.title} delay={index * 70}>
          <article className={styles.card}>
            <span className={styles.iconWrap}>
              <Icon name={item.icon} />
            </span>
            <p className={styles.group}>{item.group}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
