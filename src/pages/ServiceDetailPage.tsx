import { useParams } from "react-router-dom";
import { OfferingDetail } from "../components/sections/OfferingDetail";
import { CTA } from "../components/ui/CTA";
import { getServiceBySlug, services } from "../data/services";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFoundPage from "./NotFoundPage";

/** Service detail page resolved from the route slug. */
export default function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const service = getServiceBySlug(slug);

  usePageTitle(service?.name ?? "Page not found");

  if (!service) {
    return <NotFoundPage />;
  }

  const related = services
    .filter((item) => item.slug !== service.slug)
    .map((item) => ({ label: item.name, to: `/services/${item.slug}` }));

  return (
    <>
      <OfferingDetail
        eyebrow={service.eyebrow}
        title={service.name}
        description={service.description}
        problem={service.problem}
        approach={service.approach}
        primaryCta={{ label: "Discuss this service", to: "/contact" }}
        secondaryCta={{ label: "All services", to: "/services" }}
        listTitle="What we cover"
        items={service.offerings}
        outcomesTitle="Typical outcomes"
        outcomes={service.outcomes}
        relatedTitle="Related services"
        related={related}
      />
      <CTA
        title={`Need ${service.name} support?`}
        description="Tell us about the current state and the result you want."
        primaryLabel="Contact SDLT"
        primaryTo="/contact"
      />
    </>
  );
}
