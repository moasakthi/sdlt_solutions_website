import { useParams } from "react-router-dom";
import { OfferingDetail } from "../components/sections/OfferingDetail";
import { CTA } from "../components/ui/CTA";
import { getOfferingBySlug, offeringPages } from "../data/offerings";
import { getServiceBySlug, services } from "../data/services";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFoundPage from "./NotFoundPage";

/** Resolve a core service or a specialist offering from the route slug. */
function getSolutionPage(slug: string) {
  const service = getServiceBySlug(slug);
  if (service) {
    return { kind: "service" as const, page: service };
  }

  const offering = getOfferingBySlug(slug);
  if (offering) {
    return { kind: "offering" as const, page: offering };
  }

  return null;
}

/** Service detail page resolved from the route slug. */
export default function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const resolved = getSolutionPage(slug);

  usePageTitle(resolved?.page.name ?? "Page not found");

  if (!resolved) {
    return <NotFoundPage />;
  }

  const { page } = resolved;
  const related =
    resolved.kind === "service"
      ? [
          ...services
            .filter((item) => item.slug !== page.slug)
            .map((item) => ({ label: item.name, to: `/solutions/${item.slug}` })),
          ...offeringPages
            .filter((item) => item.parentSlug === page.slug)
            .map((item) => ({ label: item.name, to: `/solutions/${item.slug}` })),
        ]
      : [
          {
            label: services.find((item) => item.slug === resolved.page.parentSlug)?.name ?? "Solutions",
            to: `/solutions/${resolved.page.parentSlug}`,
          },
          ...offeringPages
            .filter((item) => item.slug !== page.slug)
            .map((item) => ({ label: item.name, to: `/solutions/${item.slug}` })),
        ];

  return (
    <>
      <OfferingDetail
        eyebrow={page.eyebrow}
        title={page.name}
        description={page.description}
        problem={page.problem}
        approach={page.approach}
        primaryCta={{ label: "Discuss this service", to: "/contact" }}
        secondaryCta={{ label: "All solutions", to: "/solutions" }}
        listTitle="What we cover"
        items={page.offerings}
        outcomesTitle="Typical outcomes"
        outcomes={page.outcomes}
        relatedTitle="Related solutions"
        related={related}
        startNote={"startNote" in page ? page.startNote : undefined}
        stories={page.stories}
      />
      <CTA
        title={`Need ${page.name} support?`}
        description="Tell us about the current state and the result you want."
        primaryLabel="Contact SDLT"
        primaryTo="/contact"
      />
    </>
  );
}
