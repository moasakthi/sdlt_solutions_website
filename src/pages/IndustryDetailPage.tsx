import { Link, useParams } from "react-router-dom";
import { getIndustryBySlug } from "../data/industries";
import { FeaturedArticle } from "../components/sections/FeaturedArticle";
import { StoryGrid } from "../components/sections/StoryGrid";
import { CTA } from "../components/ui/CTA";
import { Chip } from "../components/ui/Chip";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { useRouteSeo } from "../hooks/useRouteSeo";
import NotFoundPage from "./NotFoundPage";
import styles from "./IndustryDetailPage.module.css";

/** Industry detail page resolved from the route slug. */
export default function IndustryDetailPage() {
  const { slug = "" } = useParams();
  const industry = getIndustryBySlug(slug);

  useRouteSeo();

  if (!industry) {
    return <NotFoundPage />;
  }

  return (
    <>
      <Hero
        eyebrow="Industries"
        title={industry.name}
        description={industry.description}
        primaryCta={{ label: "Discuss this industry", to: "/contact" }}
        secondaryCta={{ label: "All industries", to: "/industries" }}
      />
      <Section title="Common challenges" tone="surface">
        <ul className={styles.list}>
          {industry.challenges.map((challenge) => (
            <li key={challenge}>{challenge}</li>
          ))}
        </ul>
      </Section>
      <Section title="How we approach the work">
        <p className={styles.copy}>{industry.approach}</p>
      </Section>
      <Section title="Use cases" tone="surface">
        <div className={styles.chips}>
          {industry.useCases.map((useCase) => (
            <Chip key={useCase} label={useCase} />
          ))}
        </div>
      </Section>
      {industry.featuredArticle ? (
        <Section
          eyebrow="Use case article"
          title="From proof of concept to production"
          description="A published SDLT Solutions article on taking this industry use case into live operations."
        >
          <FeaturedArticle article={industry.featuredArticle} />
        </Section>
      ) : null}
      <Section title="Techniques">
        <div className={styles.chips}>
          {industry.techniques.map((technique) => (
            <Chip key={technique} label={technique} />
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Stories"
        title={`Operating stories in ${industry.name.toLowerCase()}`}
        description="Illustrative stories from delivery. No client names and no invented results."
        tone="surface"
      >
        <StoryGrid stories={industry.stories} />
      </Section>
      <Section title="A useful first conversation">
        <p className={styles.copy}>{industry.firstConversation}</p>
      </Section>
      <Section title="Relevant solutions" tone="surface">
        <div className={styles.chips}>
          {industry.solutions.map((solution) => (
            <Chip key={solution} label={solution} />
          ))}
        </div>
        <p className={styles.more}>
          <Link to="/solutions">View all solutions</Link>
        </p>
      </Section>
      <CTA
        title={`Talk through a ${industry.name.toLowerCase()} use case`}
        description="Tell us the current state and the result you want."
        primaryLabel="Contact SDLT"
        primaryTo="/contact"
      />
    </>
  );
}
