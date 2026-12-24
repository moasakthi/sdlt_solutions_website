import { Link } from "react-router-dom";
import type { Service } from "../../data/services";
import { Chip } from "../ui/Chip";
import { Icon, type IconName } from "../ui/Icon";
import styles from "./ServicePanel.module.css";

type ServicePanelProps = {
  service: Service;
};

const serviceIcons: Record<string, IconName> = {
  "ai-data": "spark",
  fde: "embed",
  cloud: "cloud",
};

/** Larger service panel with offering chips. */
export function ServicePanel({ service }: ServicePanelProps) {
  return (
    <Link className={styles.panel} to={`/solutions/${service.slug}`}>
      <span className={styles.iconWrap}>
        <Icon name={serviceIcons[service.slug] ?? "layers"} />
      </span>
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
