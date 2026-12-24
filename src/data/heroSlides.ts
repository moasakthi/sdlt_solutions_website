import { services } from "./services";

export type HeroSlideKind = "intro" | "service" | "usecase";

export type HeroSlide = {
  id: string;
  kind: HeroSlideKind;
  eyebrow: string;
  title: string;
  description: string;
  chips?: string[];
  primaryCta: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
};

/** Use-case copy keyed by the offering name from the service catalog. */
const useCaseCopy: Record<string, string> = {
  Chatbots:
    "Give customers and staff a guided conversation that answers routine questions and hands off to a person when judgment is needed.",
  "Agentic workflows":
    "Let agents move work across CRM, ERP, and internal tools while people stay in control of the decisions that matter.",
  "Machine learning":
    "Turn historical and live data into predictions that support a real operating decision, not a one-off experiment.",
  ETL: "Move data from source systems into a trusted path for reporting, operations, and later AI work.",
  "Big data":
    "Process high-volume operational data so teams can query, monitor, and act without waiting on brittle extracts.",
  "Data analytics":
    "Give leaders a clear view of performance with definitions, dashboards, and measures the business can trust.",
  "Embedded engineering":
    "Place SDLT engineers with your operators and product owners so the system is built against the live process.",
  "Enterprise applications":
    "Ship the internal systems people use every day, shaped around the domain rather than a generic screen set.",
  "CMS platforms":
    "Build content platforms that marketing and operations teams can run without waiting on a developer for every change.",
  Ecommerce:
    "Design the catalog, checkout, and fulfilment journey so the storefront and the operating process stay aligned.",
  "Mobile apps":
    "Deliver mobile experiences for customers or field teams, connected to the same services as the rest of the estate.",
  AWS: "Design, migrate, and operate workloads on AWS with security, cost, and reliability treated as part of the architecture.",
  Azure:
    "Build and run Azure estates that fit Microsoft-centric organisations, from landing zone to day-two operations.",
  GCP: "Use Google Cloud for data-heavy and modern application workloads, with a clear path from prototype to production.",
};

const introSlide: HeroSlide = {
  id: "intro",
  kind: "intro",
  eyebrow: "AI Products & Enterprise Services",
  title: "Intelligence, Engineered for Impact.",
  description:
    "We turn complex AI concepts into scalable products and automated workflows that drive measurable growth—from day one.",
  primaryCta: { label: "Get Started", to: "/contact" },
  secondaryCta: { label: "View Solutions", to: "/solutions" },
};

const serviceSlides: HeroSlide[] = services.map((service) => ({
  id: `service-${service.slug}`,
  kind: "service",
  eyebrow: service.eyebrow,
  title: service.name,
  description: service.summary,
  chips: service.offerings,
  primaryCta: { label: `Explore ${service.name}`, to: `/solutions/${service.slug}` },
  secondaryCta: { label: "Get Started", to: "/contact" },
}));

const useCaseSlides: HeroSlide[] = services.flatMap((service) =>
  service.offerings.map((offering) => ({
    id: `usecase-${service.slug}-${offering.toLowerCase().replace(/\s+/g, "-")}`,
    kind: "usecase" as const,
    eyebrow: `${service.name} use case`,
    title: offering,
    description: useCaseCopy[offering] ?? service.summary,
    chips: [service.name],
    primaryCta: { label: "Discuss this use case", to: "/contact" },
    secondaryCta: { label: `View ${service.name}`, to: `/solutions/${service.slug}` },
  })),
);

/** Homepage hero sequence: brand headline, services, then use cases. */
export const heroSlides: HeroSlide[] = [introSlide, ...serviceSlides, ...useCaseSlides];
