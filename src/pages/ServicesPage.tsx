import { offeringPages } from "../data/offerings";
import { solutionsListing } from "../data/pages";
import { services } from "../data/services";
import { solutionListingStories } from "../data/stories";
import { ServicePanel } from "../components/sections/ServicePanel";
import { StoryGrid } from "../components/sections/StoryGrid";
import { Card } from "../components/ui/Card";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";

/** Service listing page. */
export default function ServicesPage() {
  usePageTitle("Solutions");

  return (
    <>
      <Hero
        eyebrow="Solutions"
        title={solutionsListing.title}
        description={solutionsListing.description}
        primaryCta={{ label: "Get Started", to: "/contact" }}
      />
      <Section>
        <Grid columns={3}>
          {services.map((service) => (
            <ServicePanel key={service.slug} service={service} />
          ))}
        </Grid>
      </Section>
      <Section
        eyebrow="Specialist paths"
        title="Start with the work in front of you"
        description="Chatbots and agents, data platforms, and application delivery sit under the three core solutions."
        tone="surface"
      >
        <Grid columns={3}>
          {offeringPages.map((offering) => (
            <Card
              key={offering.slug}
              eyebrow={offering.eyebrow}
              title={offering.name}
              description={offering.summary}
              to={`/solutions/${offering.slug}`}
              footer="View solution"
            />
          ))}
        </Grid>
      </Section>
      <Section
        eyebrow="Stories"
        title="How engagements usually begin"
        description="Illustrative stories from delivery. No client names and no invented results."
      >
        <StoryGrid stories={solutionListingStories} />
      </Section>
      <CTA
        title="Have a delivery brief ready?"
        description="Share the current state and the result you want. We will recommend a solution path."
        primaryLabel="Book a Free Discovery Call"
        primaryTo="/contact"
      />
    </>
  );
}
