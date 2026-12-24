import { Link } from "react-router-dom";
import type { Story } from "../../data/stories";
import { Chip } from "../ui/Chip";
import { Hero } from "../ui/Hero";
import { Section } from "../ui/Section";
import { StoryGrid } from "./StoryGrid";
import styles from "./OfferingDetail.module.css";

type RelatedLink = {
  label: string;
  to: string;
};

type OfferingDetailProps = {
  eyebrow: string;
  title: string;
  description: string;
  problem: string;
  approach: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  listTitle: string;
  items: string[];
  outcomesTitle: string;
  outcomes: string[];
  relatedTitle: string;
  related: RelatedLink[];
  startNote?: string;
  stories?: Story[];
};

/** Story layout for service detail pages. */
export function OfferingDetail({
  eyebrow,
  title,
  description,
  problem,
  approach,
  primaryCta,
  secondaryCta,
  listTitle,
  items,
  outcomesTitle,
  outcomes,
  relatedTitle,
  related,
  startNote,
  stories,
}: OfferingDetailProps) {
  return (
    <>
      <Hero
        eyebrow={eyebrow}
        title={title}
        description={description}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />
      <Section tone="surface">
        <div className={styles.story}>
          <article>
            <p className={styles.label}>The problem</p>
            <p>{problem}</p>
          </article>
          <article>
            <p className={styles.label}>The approach</p>
            <p>{approach}</p>
          </article>
        </div>
      </Section>
      <Section title={listTitle}>
        <div className={styles.chips}>
          {items.map((item) => (
            <Chip key={item} label={item} />
          ))}
        </div>
      </Section>
      <Section title={outcomesTitle} tone="surface">
        <ol className={styles.outcomes}>
          {outcomes.map((outcome, index) => (
            <li key={outcome}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{outcome}</p>
            </li>
          ))}
        </ol>
      </Section>
      {startNote ? (
        <Section title="Where this work starts">
          <p className={styles.note}>{startNote}</p>
        </Section>
      ) : null}
      {stories?.length ? (
        <Section
          eyebrow="Stories"
          title="Operating situations this work is built for"
          description="Illustrative stories from delivery. No client names and no invented results."
          tone="surface"
        >
          <StoryGrid stories={stories} />
        </Section>
      ) : null}
      <Section title={relatedTitle}>
        <div className={styles.related}>
          {related.map((item) => (
            <Link key={item.to} className={styles.relatedLink} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
