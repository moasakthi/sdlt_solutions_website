import type { Story } from "./stories";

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
  startNote: string;
  stories: Story[];
};

/** Service catalog used by listing and detail pages. */
export const services: Service[] = [
  {
    slug: "ai-data",
    name: "AI & Data",
    eyebrow: "Intelligence and pipelines",
    summary:
      "AI products, agents, and data platforms that turn operational information into decisions and automated work.",
    description:
      "We design and ship AI and data systems together: chatbots, agentic workflows, machine learning, ETL, big data pipelines, and analytics. The work covers discovery, architecture, build, evaluation, and handover.",
    problem:
      "AI and analytics stall when the data path is brittle, the use case is vague, or the model never reaches a real operating process.",
    approach:
      "We start with the decision or workflow that matters, then build the data foundation and the AI experience around that outcome.",
    offerings: [
      "Chatbots",
      "Agentic workflows",
      "Machine learning",
      "ETL",
      "Big data",
      "Data analytics",
    ],
    outcomes: [
      "Use cases tied to a measurable operating result",
      "Reliable pipelines from source systems to consumers",
      "AI workflows with evaluation and human oversight",
    ],
    startNote:
      "Name the decision, the source systems, the review point, and the measure of success before a model or assistant is built.",
    stories: [
      {
        title: "The weekly decision still waits on extracts",
        situation:
          "Analysts rebuild the same report from several systems.",
        response:
          "SDLT names the decision, repairs the data path, and puts the result where the owner already works.",
      },
      {
        title: "The model has no review point",
        situation:
          "A prediction looks useful in a workshop and then meets a live exception.",
        response:
          "SDLT adds evaluation criteria, a human review step, and a measure of success before production use.",
      },
      {
        title: "AI and analytics were bought as separate projects",
        situation:
          "The assistant cannot see the same facts as the dashboard.",
        response:
          "SDLT builds one foundation that both consumers can trust.",
      },
    ],
  },
  {
    slug: "fde",
    name: "Forward Deployed Engineering",
    eyebrow: "FDE",
    summary:
      "Engineers who work alongside your team to design, build, and ship production systems in your environment.",
    description:
      "Forward Deployed Engineering puts SDLT engineers next to the people who own the problem. We embed with your operators, product owners, and platform teams, then deliver the application, integration, and operating path in live conditions.",
    problem:
      "Delivery slows down when requirements travel through layers of handoff and the people building the system never see how the work actually happens.",
    approach:
      "We join the working team, learn the domain in context, and ship increments that fit the real process, stack, and constraints.",
    offerings: [
      "Embedded engineering",
      "Enterprise applications",
      "CMS platforms",
      "Ecommerce",
      "Mobile apps",
    ],
    outcomes: [
      "Faster decisions because engineering sits with the problem",
      "Software shaped around the live operating process",
      "A maintainable system your team can own after launch",
    ],
    startNote:
      "SDLT engineers join the live queue, the exception path, and the stack already in use. Increments ship against that reality, then the internal team receives the operating context.",
    stories: [
      {
        title: "Requirements travelled too far",
        situation:
          "The delivered screen matches the document and misses the live queue.",
        response:
          "SDLT engineers join the operators, watch the exceptions, and ship against that reality.",
      },
      {
        title: "The internal team is at capacity",
        situation: "Product work is waiting on platform and integration debt.",
        response:
          "SDLT embeds, ships increments in the live stack, and leaves the context the team needs to continue.",
      },
      {
        title: "Go-live happened, ownership did not",
        situation: "The project team left with the operating knowledge.",
        response:
          "SDLT treats handover as part of delivery: run context, next-release path, and a system the client can maintain.",
      },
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
      "Operating practices for cost, security, and reliability",
    ],
    startNote:
      "Landing zone, wave plan, cutover, rollback, and the owner for cost, security, and recovery after go-live. Platforms: AWS, Azure, and GCP.",
    stories: [
      {
        title: "The landing zone was an afterthought",
        situation:
          "Workloads moved before identity, networking, and recovery were agreed.",
        response:
          "SDLT designs the foundation and the owner for cost, security, and recovery first.",
      },
      {
        title: "Migration was planned as one big bang",
        situation: "The business could not absorb a single cutover.",
        response:
          "SDLT moves in controlled waves, each with a cutover path and a rollback path.",
      },
      {
        title: "The new platform has no watcher",
        situation:
          "After go-live, cost, alerts, and change control have no named owner.",
        response:
          "SDLT leaves a runbook the internal team can use without waiting for the original project.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
