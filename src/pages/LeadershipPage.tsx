import { leaders } from "../data/leadership";
import { LeaderCard } from "../components/sections/LeaderCard";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Hero } from "../components/ui/Hero";
import { Reveal } from "../components/ui/Reveal";
import { Section } from "../components/ui/Section";
import { useRouteSeo } from "../hooks/useRouteSeo";
import styles from "./LeadershipPage.module.css";

/** Leadership page linked from the About dropdown. */
export default function LeadershipPage() {
  useRouteSeo();

  return (
    <>
      <Hero
        eyebrow="Leadership"
        title="The people accountable for the work."
        description="SDLT Solutions is led by the people who own the company, the technology, and the financial discipline behind delivery."
        primaryCta={{ label: "Get Started", to: "/contact" }}
        secondaryCta={{ label: "Our story", to: "/about" }}
      />
      <Section
        eyebrow="Team"
        title="Leadership portraits"
        description="Divya Anandraj and Siva Sakthi Velan are shown below. Kavitha’s portrait and each LinkedIn profile link will be added when they are confirmed."
      >
        <Grid columns={3}>
          {leaders.map((leader, index) => (
            <Reveal key={leader.name} delay={index * 90}>
              <LeaderCard leader={leader} />
            </Reveal>
          ))}
        </Grid>
        <p className={styles.note}>
          LinkedIn icons stay in place until each profile URL is confirmed.
        </p>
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
