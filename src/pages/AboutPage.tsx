import { methodSteps, trustPillars, values } from "../data/content";
import { aboutStory } from "../data/pages";
import { CTA } from "../components/ui/CTA";
import { Card } from "../components/ui/Card";
import { Grid } from "../components/ui/Grid";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./AboutPage.module.css";

/** Company about page. */
export default function AboutPage() {
  usePageTitle("About");

  return (
    <>
      <Hero
        eyebrow="About"
        title={aboutStory.title}
        description={aboutStory.description}
        primaryCta={{ label: "Get Started", to: "/contact" }}
        secondaryCta={{ label: "Leadership", to: "/about/leadership" }}
      />
      <Section
        id="why-sdlt"
        eyebrow="Stance"
        title="What we believe"
        description="Every engagement starts with the outcome, the operating constraints, and a delivery path the team can actually run."
        tone="surface"
      >
        <Grid columns={3}>
          {values.map((item) => (
            <Card key={item.title} title={item.title} description={item.description} />
          ))}
        </Grid>
      </Section>
      <Section
        eyebrow="Trust"
        title="Built so your team can keep running it"
        description="Trust comes from ownership, human accountability, a real handover, and interfaces people can actually use."
      >
        <Grid columns={2}>
          {trustPillars.map((item) => (
            <Card
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </Grid>
      </Section>
      <Section
        id="methodology"
        eyebrow="Methodology"
        title="From Idea to Intelligent Launch"
        description="The same five-step path is used across AI & Data, Forward Deployed Engineering, and Cloud. Each step leaves something the team can inspect."
        tone="surface"
      >
        <ol className={styles.timeline}>
          {methodSteps.map((item) => (
            <li key={item.step}>
              <span>{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className={styles.outcome}>{item.outcome}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CTA
        title="Ready to Build What’s Next?"
        description="Let’s turn your biggest operational challenge into your sharpest competitive edge."
        primaryLabel="Book a Free Discovery Call"
        primaryTo="/contact"
      />
    </>
  );
}
