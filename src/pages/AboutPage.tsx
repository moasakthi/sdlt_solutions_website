import { CTA } from "../components/ui/CTA";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./AboutPage.module.css";

const beliefs = [
  {
    title: "Start from the domain",
    description:
      "The business language comes first. Products, agents, data, and cloud are chosen around that model.",
  },
  {
    title: "Keep people accountable",
    description:
      "AI is useful when review, ownership, and the cost of a wrong decision stay visible.",
  },
  {
    title: "Ship something operable",
    description:
      "A pilot only counts if the team can run it, judge it, and improve it after launch.",
  },
];

const timeline = [
  {
    step: "01",
    title: "Product conversation",
    description:
      "We look at fit, rollout, and how Human-in-the-Loop or a domain accelerator would sit in your environment.",
  },
  {
    step: "02",
    title: "Service conversation",
    description:
      "We scope the delivery plan and the systems to connect across AI, data, applications, and cloud.",
  },
  {
    step: "03",
    title: "Joined-up engagement",
    description:
      "When both are needed, the product and the delivery work share one outcome and one operating rhythm.",
  },
];

/** Company about page. */
export default function AboutPage() {
  usePageTitle("About");

  return (
    <>
      <Hero
        eyebrow="About"
        title="A studio for agent products and the systems around them."
        description="SDLT Solutions helps organizations design AI agents, data platforms, applications, and cloud foundations with a practical delivery stance."
        primaryCta={{ label: "Work with us", to: "/contact" }}
      />
      <Section
        eyebrow="Stance"
        title="What we believe"
        description="Every engagement starts with the outcome, the domain, and the constraints. From there we recommend a product, a service, or both."
        tone="surface"
      >
        <div className={styles.beliefs}>
          {beliefs.map((belief) => (
            <article key={belief.title} className={styles.belief}>
              <h3>{belief.title}</h3>
              <p>{belief.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Engagement" title="How a conversation becomes work">
        <ol className={styles.timeline}>
          {timeline.map((item) => (
            <li key={item.step}>
              <span>{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CTA
        title="Want to talk through a use case?"
        description="Reach out by email, phone, or WhatsApp and we will take it from there."
        primaryLabel="Contact SDLT"
        primaryTo="/contact"
      />
    </>
  );
}
