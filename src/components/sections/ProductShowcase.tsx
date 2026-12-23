import { Link } from "react-router-dom";
import type { Product } from "../../data/products";
import { Chip } from "../ui/Chip";
import styles from "./ProductShowcase.module.css";

type ProductShowcaseProps = {
  product: Product;
  index: number;
};

/** Full-width product band used on Home and Products. */
export function ProductShowcase({ product, index }: ProductShowcaseProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={styles.band}>
      <p className={styles.number}>{number}</p>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{product.eyebrow}</p>
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.summary}>{product.summary}</p>
        <div className={styles.chips}>
          {product.capabilities.slice(0, 3).map((item) => (
            <Chip key={item} label={item} />
          ))}
        </div>
      </div>
      <Link className={styles.link} to={`/products/${product.slug}`}>
        View product
      </Link>
    </article>
  );
}
