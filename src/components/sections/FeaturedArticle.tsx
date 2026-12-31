import type { FeaturedArticle as FeaturedArticleData } from "../../data/industries";
import { Button } from "../ui/Button";
import { LinkedInIcon } from "../ui/LinkedInIcon";
import styles from "./FeaturedArticle.module.css";

type FeaturedArticleProps = {
  article: FeaturedArticleData;
};

/** External article card used on industry pages that publish a related LinkedIn piece. */
export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <article className={styles.card}>
      <p className={styles.eyebrow}>
        <LinkedInIcon className={styles.icon} />
        {article.eyebrow}
      </p>
      <h3 className={styles.title}>{article.title}</h3>
      <p className={styles.summary}>{article.summary}</p>
      <p className={styles.meta}>Published {article.published}</p>
      <Button href={article.href} variant="secondary">
        Read on LinkedIn
      </Button>
    </article>
  );
}
