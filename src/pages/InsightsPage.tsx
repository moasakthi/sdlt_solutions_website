import { Link, useSearchParams } from "react-router-dom";
import {
  getInsightListingCopy,
  getInsightsByType,
  insightTypeLabels,
  type InsightType,
} from "../data/insights";
import { Card } from "../components/ui/Card";
import { CTA } from "../components/ui/CTA";
import { Grid } from "../components/ui/Grid";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./InsightsPage.module.css";

const filters: Array<{ label: string; value?: InsightType }> = [
  { label: "All" },
  { label: "Articles", value: "article" },
  { label: "Case studies", value: "case-study" },
  { label: "Delivery playbooks", value: "playbook" },
  { label: "Company news", value: "news" },
];

/** Insight listing page with type filters from the Insights dropdown. */
export default function InsightsPage() {
  const [params] = useSearchParams();
  const type = params.get("type");
  const items = getInsightsByType(type);
  const copy = getInsightListingCopy(type);

  usePageTitle(copy.pageTitle);

  return (
    <>
      <Hero
        eyebrow="Insights"
        title={copy.title}
        description={copy.description}
        primaryCta={{ label: "Get Started", to: "/contact" }}
      />
      <Section>
        <div className={styles.filters}>
          {filters.map((filter) => {
            const href = filter.value ? `/insights?type=${filter.value}` : "/insights";
            const active = filter.value ? type === filter.value : !type;

            return (
              <Link
                key={filter.label}
                to={href}
                className={active ? styles.active : styles.filter}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>
        <Grid columns={2}>
          {items.map((insight) => (
            <Card
              key={insight.slug}
              eyebrow={insightTypeLabels[insight.type]}
              title={insight.title}
              description={insight.summary}
              to={`/insights/${insight.slug}`}
              footer="Read more"
            />
          ))}
        </Grid>
      </Section>
      <CTA
        title="Want to talk through a live problem?"
        description="Share the current state and the result you want."
        primaryLabel="Book a Free Discovery Call"
        primaryTo="/contact"
      />
    </>
  );
}
