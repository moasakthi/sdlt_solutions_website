import { services } from "../data/services";
import { ServicePanel } from "../components/sections/ServicePanel";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";

/** Service listing page. */
export default function ServicesPage() {
  usePageTitle("Services");

  return (
    <>
      <Hero
        eyebrow="Services"
        title="Specialist delivery, from model to cloud."
        description="AI, data, application development, and cloud work, scoped to the outcome you need."
        primaryCta={{ label: "Start a conversation", to: "/contact" }}
      />
      <Section>
        <Grid columns={2}>
          {services.map((service) => (
            <ServicePanel key={service.slug} service={service} />
          ))}
        </Grid>
      </Section>
      <CTA
        title="Have a delivery brief ready?"
        description="Share the current state and the result you want. We will recommend a service path."
        primaryLabel="Contact us"
        primaryTo="/contact"
      />
    </>
  );
}
