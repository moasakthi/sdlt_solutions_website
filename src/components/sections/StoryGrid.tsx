import type { Story } from "../../data/stories";
import { Grid } from "../ui/Grid";
import { Reveal } from "../ui/Reveal";
import styles from "./StoryGrid.module.css";

type StoryGridProps = {
  stories: Story[];
};

/** Reusable three-up grid of illustrative operating stories. */
export function StoryGrid({ stories }: StoryGridProps) {
  return (
    <Grid columns={3}>
      {stories.map((story, index) => (
        <Reveal key={story.title} delay={index * 80}>
          <article className={styles.story}>
            <p className={styles.kicker}>Story {String(index + 1).padStart(2, "0")}</p>
            <h3>{story.title}</h3>
            <p>{story.situation}</p>
            <p className={styles.response}>{story.response}</p>
          </article>
        </Reveal>
      ))}
    </Grid>
  );
}
