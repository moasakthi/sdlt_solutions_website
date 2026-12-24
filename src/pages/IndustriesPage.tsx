import { industries } from "../data/industries";
import { industriesListing } from "../data/pages";
import { industryListingStories } from "../data/stories";
import { StoryGrid } from "../components/sections/StoryGrid";
import { Card } from "../components/ui/Card";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";

/** Industry listing page. */
export default function IndustriesPage() {
  usePageTitle("Industries");

  return (
    <>
      <Hero
        eyebrow="Industries"
        title={industriesListing.title}
        description={industriesListing.description}
        primaryCta={{ label: "Get Started", to: "/contact" }}
      />
      <Section>
        <Grid columns={3}>
          {industries.map((industry) => (
            <Card
              key={industry.slug}
              title={industry.name}
              description={industry.summary}
              to={`/industries/${industry.slug}`}
              footer="View industry"
            />
          ))}
        </Grid>
      </Section>
      <Section
        eyebrow="Stories"
        title="Operating contexts we design around"
        description="Illustrative stories from delivery. No client names and no invented results."
        tone="surface"
      >
        <StoryGrid stories={industryListingStories} />
      </Section>
      <CTA
        title="Need a conversation in your industry context?"
        description="Share the operating constraint and the result you want. We will recommend a solution path."
        primaryLabel="Book a Free Discovery Call"
        primaryTo="/contact"
      />
    </>
  );
}
