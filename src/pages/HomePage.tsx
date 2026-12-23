import { Link } from "react-router-dom";
import { products } from "../data/products";
import { services } from "../data/services";
import { ProductShowcase } from "../components/sections/ProductShowcase";
import { ServicePanel } from "../components/sections/ServicePanel";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./HomePage.module.css";

const method = [
  {
    step: "01",
    title: "Discover",
    description: "Clarify the decision, the domain, and the systems already in play.",
  },
  {
    step: "02",
    title: "Design",
    description: "Shape the product fit, workflow, data path, and operating model.",
  },
  {
    step: "03",
    title: "Build",
    description: "Deliver the agent, application, pipeline, or cloud foundation in usable increments.",
  },
  {
    step: "04",
    title: "Operate",
    description: "Hand over with review gates, monitoring, and a path to the next release.",
  },
];

/** Marketing home page. */
export default function HomePage() {
  usePageTitle("Home");

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>SDLT Solutions</p>
            <h1>Agents that work. Systems that last.</h1>
            <p className={styles.lead}>
              SDLT Solutions builds AI agent products and delivers the data,
              applications, and cloud systems around them.
            </p>
            <div className={styles.actions}>
              <Button to="/products">Explore products</Button>
              <Button to="/services" variant="secondary">
                View services
              </Button>
            </div>
          </div>
          <ol className={styles.index}>
            {products.map((product, index) => (
              <li key={product.slug}>
                <Link to={`/products/${product.slug}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{product.name}</strong>
                    <p>{product.eyebrow}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Section
        eyebrow="Products"
        title="Three products. One operating idea."
        description="Use a product when you need a repeatable way to build agents, run them, or start from a proven domain."
      >
        {products.map((product, index) => (
          <ProductShowcase key={product.slug} product={product} index={index} />
        ))}
      </Section>

      <Section
        eyebrow="Services"
        title="Delivery across AI, data, applications, and cloud"
        description="Engage SDLT for a focused specialist piece or a joined-up programme."
        tone="surface"
      >
        <Grid columns={2}>
          {services.map((service) => (
            <ServicePanel key={service.slug} service={service} />
          ))}
        </Grid>
      </Section>

      <Section eyebrow="Method" title="How the work moves">
        <div className={styles.method}>
          {method.map((item) => (
            <article key={item.step} className={styles.methodItem}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTA
        title="Bring the use case. We will shape the path."
        description="Tell us whether you need a product, a delivery team, or both."
        primaryLabel="Start a conversation"
        primaryTo="/contact"
      />
    </>
  );
}
