import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon, type IconName } from "./Icon";
import styles from "./Card.module.css";

type CardProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  to?: string;
  footer?: ReactNode;
  icon?: IconName;
};

/** Reusable content card for services, capabilities, and highlights. */
export function Card({ eyebrow, title, description, to, footer, icon }: CardProps) {
  const content = (
    <>
      {icon ? (
        <span className={styles.iconWrap}>
          <Icon name={icon} />
        </span>
      ) : null}
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h3 className={styles.title}>{title}</h3>
      {description ? <p className={styles.description}>{description}</p> : null}
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </>
  );

  if (to) {
    return (
      <Link className={styles.card} to={to}>
        {content}
      </Link>
    );
  }

  return <article className={styles.card}>{content}</article>;
}
