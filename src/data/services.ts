export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  offerings: string[];
  outcomes: string[];
};

/** Service catalog used by listing and detail pages. */
export const services: Service[] = [
  {
    slug: "ai",
    name: "AI Services",
    eyebrow: "Chatbots, agents, and ML",
    summary:
      "Chatbots, agentic workflows, and machine learning built for a real operating environment.",
    description:
      "We apply AI where it changes the work: customer conversations, internal workflows, and models that support a decision. The engagement covers discovery, design, build, evaluation, and handover.",
    problem:
      "AI projects often stop at a prototype because the conversation flow, data, review process, or production path was never designed.",
    approach:
      "We pick one operational use case, define what good looks like, and build the chatbot, agent workflow, or model with evaluation and human oversight from the start.",
    offerings: ["Chatbots", "Agentic workflows", "Machine learning"],
    outcomes: [
      "Faster response for customers and staff",
      "Repeatable workflows with human oversight",
      "Models tied to a real business decision",
    ],
  },
  {
    slug: "data",
    name: "Data",
    eyebrow: "Pipelines and analytics",
    summary:
      "ETL, big data pipelines, and analytics that make operational data usable.",
    description:
      "We design the path from source systems to reporting and AI. That includes ingestion, transformation, storage, and the analytics experience teams actually use.",
    problem:
      "Leaders cannot trust the numbers when pipelines are brittle, definitions drift, and analytics sit apart from the systems that create the data.",
    approach:
      "We map the sources, agree the business definitions, and build pipelines that serve both operational reporting and later AI use.",
    offerings: ["ETL", "Big data", "Data analytics"],
    outcomes: [
      "Reliable pipelines from source to consumer",
      "A clearer view of operational performance",
      "Data ready for analytics and AI work",
    ],
  },
  {
    slug: "app-development",
    name: "App Development",
    eyebrow: "Enterprise and customer apps",
    summary:
      "Enterprise applications, CMS platforms, ecommerce, and mobile apps built for daily operations.",
    description:
      "We build the software people use every day: internal enterprise systems, content platforms, ecommerce journeys, and mobile applications. The focus is a maintainable product, not a one-off screen set.",
    problem:
      "Many applications launch quickly and then become hard to change, because the domain, content model, or mobile journey was never designed as a system.",
    approach:
      "We start with the user journey and the operating process, then build the application, CMS, commerce flow, or mobile app around that model.",
    offerings: ["Enterprise applications", "CMS", "Ecommerce", "Mobile apps"],
    outcomes: [
      "Software aligned to the actual business process",
      "Consistent experience across web and mobile",
      "A codebase that can grow with the product",
    ],
  },
  {
    slug: "cloud",
    name: "Cloud",
    eyebrow: "AWS, Azure, and GCP",
    summary:
      "Architecture, migration, and operations on AWS, Azure, and Google Cloud.",
    description:
      "We help organizations design cloud foundations, move workloads, and run them with security, cost, and reliability in view. Delivery can cover one platform or a multi-cloud estate.",
    problem:
      "Cloud work fails quietly when architecture, migration, and operations are treated as separate projects with no owner for cost, security, or uptime.",
    approach:
      "We design the landing zone and operating model first, then migrate in controlled waves and leave a runbook the team can actually use.",
    offerings: ["AWS", "Azure", "GCP"],
    outcomes: [
      "Cloud architecture matched to the workload",
      "Safer migration with a clear cutover plan",
      "Operating practices for cost, security, and uptime",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
