import { products } from "../data/products";
import { ProductShowcase } from "../components/sections/ProductShowcase";
import { CTA } from "../components/ui/CTA";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";

/** Product listing page. */
export default function ProductsPage() {
  usePageTitle("Products");

  return (
    <>
      <Hero
        eyebrow="Products"
        title="Build agents. Run them. Start from the domain."
        description="AI Agent Factory, AgentGraph, and Domain Driven Accelerators cover the product side of SDLT Solutions."
        primaryCta={{ label: "Talk to us", to: "/contact" }}
      />
      <Section>
        {products.map((product, index) => (
          <ProductShowcase key={product.slug} product={product} index={index} />
        ))}
      </Section>
      <CTA
        title="Not sure which product fits?"
        description="Share the use case and we will map it to Agent Factory, AgentGraph, or a domain accelerator."
        primaryLabel="Contact us"
        primaryTo="/contact"
      />
    </>
  );
}
