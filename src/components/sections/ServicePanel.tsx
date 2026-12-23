import { Link } from "react-router-dom";
import type { Service } from "../../data/services";
import { Chip } from "../ui/Chip";
import styles from "./ServicePanel.module.css";

type ServicePanelProps = {
  service: Service;
};

/** Larger service panel with offering chips. */
export function ServicePanel({ service }: ServicePanelProps) {
  return (
    <Link className={styles.panel} to={`/services/${service.slug}`}>
      <p className={styles.eyebrow}>{service.eyebrow}</p>
      <h3 className={styles.title}>{service.name}</h3>
      <p className={styles.summary}>{service.summary}</p>
      <div className={styles.chips}>
        {service.offerings.map((item) => (
          <Chip key={item} label={item} />
        ))}
      </div>
    </Link>
  );
}
