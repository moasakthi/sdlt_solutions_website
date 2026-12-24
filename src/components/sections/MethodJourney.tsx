import { useEffect, useRef, useState } from "react";
import { methodSteps } from "../../data/content";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./MethodJourney.module.css";

/** Animated five-step methodology journey for the landing page. */
export function MethodJourney() {
  const reducedMotion = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const nodes = listRef.current?.querySelectorAll("li");
    if (!nodes?.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) {
          return;
        }

        const index = Number((visible.target as HTMLElement).dataset.index);
        if (!Number.isNaN(index)) {
          setActiveStep(index);
        }
      },
      { threshold: [0.35, 0.6], rootMargin: "-20% 0px -35% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <ol ref={listRef} className={styles.journey}>
      {methodSteps.map((item, index) => {
        const active = reducedMotion || index <= activeStep;

        return (
          <li
            key={item.step}
            data-index={index}
            className={active ? styles.active : undefined}
          >
            <Reveal delay={index * 90}>
              <article className={styles.card}>
                <div className={styles.marker}>
                  <span>{item.step}</span>
                </div>
                <div className={styles.titleRow}>
                  <Icon name={item.icon} />
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
                <p className={styles.outcome}>{item.outcome}</p>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
