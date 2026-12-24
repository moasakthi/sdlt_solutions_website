import { useParams } from "react-router-dom";
import { getInsightBySlug, insightTypeLabels } from "../data/insights";
import { CTA } from "../components/ui/CTA";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFoundPage from "./NotFoundPage";
import styles from "./InsightDetailPage.module.css";

/** Insight detail page resolved from the route slug. */
export default function InsightDetailPage() {
  const { slug = "" } = useParams();
  const insight = getInsightBySlug(slug);

  usePageTitle(insight?.title ?? "Page not found");

  if (!insight) {
    return <NotFoundPage />;
  }

  return (
    <>
      <Hero
        eyebrow={insightTypeLabels[insight.type]}
        title={insight.title}
        description={insight.summary}
        primaryCta={{ label: "Get Started", to: "/contact" }}
        secondaryCta={{ label: "All insights", to: "/insights" }}
      />
      <Section tone="surface">
        <div className={styles.copy}>
          {insight.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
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
