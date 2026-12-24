import { capabilities, challengePoints, trustPillars } from "../data/content";
import { industries } from "../data/industries";
import { insights, insightTypeLabels } from "../data/insights";
import { services } from "../data/services";
import { HeroCarousel } from "../components/sections/HeroCarousel";
import { MethodJourney } from "../components/sections/MethodJourney";
import { ServicePanel } from "../components/sections/ServicePanel";
import { TechniqueGrid } from "../components/sections/TechniqueGrid";
import { TrustBar } from "../components/sections/TrustBar";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Reveal } from "../components/ui/Reveal";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./HomePage.module.css";

/** Marketing home page told as a top-to-bottom delivery story. */
export default function HomePage() {
  usePageTitle("Home");

  return (
    <>
      <HeroCarousel />
      <TrustBar />

      <Section
        eyebrow="The stall"
        title="Most AI and platform work never reaches the operation."
        description="The gap is rarely the idea alone. It is the missing decision, the brittle data path, the handoff, and the platform nobody owns after launch."
      >
        <Grid columns={2}>
          {challengePoints.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <Card icon={item.icon} title={item.title} description={item.description} />
            </Reveal>
          ))}
        </Grid>
      </Section>

      <Section
        eyebrow="The pitch"
        title="Intelligence, engineered for impact."
        description="We turn complex AI concepts into scalable products and automated workflows that drive measurable growth. The work can start as a focused specialist piece or a joined-up programme."
        tone="surface"
      >
        <div className={styles.pitch}>
          <Reveal>
            <p>
              SDLT Solutions designs AI and data systems, embeds engineering with the people who own
              the work, and runs the result on AWS, Azure, or GCP. Stop experimenting in isolation.
              Start shipping systems your team can operate.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className={styles.pitchActions}>
              <Button to="/contact">Book a Free Discovery Call</Button>
              <Button to="/solutions" variant="secondary">
                View Solutions
              </Button>
            </div>
          </Reveal>
        </div>
        <Grid columns={3}>
          {capabilities.map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <Card icon={item.icon} title={item.title} description={item.description} />
            </Reveal>
          ))}
        </Grid>
      </Section>

      <Section
        eyebrow="Solutions"
        title="Three ways to engage"
        description="AI & Data, Forward Deployed Engineering, and Cloud delivery on AWS, Azure, and GCP."
      >
        <Grid columns={3}>
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 90}>
              <ServicePanel service={service} />
            </Reveal>
          ))}
        </Grid>
      </Section>

      <Section
        eyebrow="Techniques"
        title="The methods behind the work"
        description="Each engagement uses a practical set of techniques: conversational AI, agents, data platforms, embedded delivery, and cloud operations."
        tone="surface"
      >
        <TechniqueGrid />
      </Section>

      <Section
        eyebrow="Methodology"
        title="From Idea to Intelligent Launch"
        description="A transparent five-step path used across AI & Data, Forward Deployed Engineering, and Cloud. Each step leaves something the team can inspect."
      >
        <MethodJourney />
      </Section>

      <Section
        eyebrow="Industries"
        title="Delivery shaped around the operating context"
        description="The same methods are applied differently in financial services, healthcare, retail, manufacturing, logistics, and technology teams."
        tone="surface"
      >
        <Grid columns={3}>
          {industries.map((industry, index) => (
            <Reveal key={industry.slug} delay={index * 70}>
              <Card
                title={industry.name}
                description={industry.summary}
                to={`/industries/${industry.slug}`}
                footer="View industry"
              />
            </Reveal>
          ))}
        </Grid>
      </Section>

      <Section
        eyebrow="Trust"
        title="Built so your team can keep running it"
        description="Trust comes from ownership, human accountability, a real handover, and interfaces people can actually use."
      >
        <Grid columns={2}>
          {trustPillars.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <Card icon={item.icon} title={item.title} description={item.description} />
            </Reveal>
          ))}
        </Grid>
      </Section>

      <Section
        eyebrow="Insights"
        title="Notes from delivery, not from a slide deck"
        description="Short articles, case studies, and playbooks that show how the work is approached."
        tone="surface"
      >
        <Grid columns={2}>
          {insights.slice(0, 4).map((insight, index) => (
            <Reveal key={insight.slug} delay={index * 70}>
              <Card
                eyebrow={insightTypeLabels[insight.type]}
                title={insight.title}
                description={insight.summary}
                to={`/insights/${insight.slug}`}
                footer="Read more"
              />
            </Reveal>
          ))}
        </Grid>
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
