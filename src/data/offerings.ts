import type { Story } from "./stories";

export type OfferingPage = {
  slug: string;
  name: string;
  eyebrow: string;
  parentSlug: string;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  offerings: string[];
  outcomes: string[];
  stories: Story[];
};

/** Specialist solution pages linked from the Solutions dropdown. */
export const offeringPages: OfferingPage[] = [
  {
    slug: "chatbots-agents",
    name: "Chatbots & Agents",
    eyebrow: "AI & Data",
    parentSlug: "ai-data",
    summary:
      "Conversations and agents that stay inside the operating rules.",
    description:
      "SDLT builds staff and customer assistants on approved knowledge, then connects them to the systems people already use. Agents gather context and take bounded actions. A person remains accountable where the decision matters.",
    problem:
      "A chatbot that answers from an unapproved source, or an agent that acts without a review point, creates risk faster than it saves time.",
    approach:
      "Start with the request the user actually makes. Connect approved knowledge, the systems staff already use, and a human escalation path.",
    offerings: [
      "Customer and staff assistants",
      "Knowledge retrieval",
      "CRM and ERP handoff",
      "Multi-step agent workflows",
      "Evaluation before production use",
    ],
    outcomes: [
      "Fewer repetitive requests",
      "A clear escalation path",
      "An assistant the operations team can supervise",
    ],
    stories: [
      {
        title: "Staff answer the same request all day",
        situation: "The knowledge lives in documents and inboxes.",
        response:
          "SDLT builds an assistant on approved sources, with a clear escalation path to a person.",
      },
      {
        title: "An agent can act, and supervision is missing",
        situation: "The workflow gathers context and then takes unbounded steps.",
        response:
          "SDLT limits the actions, logs the path, and keeps a human review point where accountability matters.",
      },
      {
        title: "The chatbot cannot reach the system of record",
        situation:
          "It answers, then the user retypes the same facts into CRM or ERP.",
        response:
          "SDLT connects the conversation to the systems staff already use.",
      },
    ],
  },
  {
    slug: "data-platforms",
    name: "Data platforms",
    eyebrow: "AI & Data",
    parentSlug: "ai-data",
    summary: "A data path analytics and AI can trust.",
    description:
      "SDLT maps the consumer first, then builds ETL, big-data movement, quality checks, and the serving layer that reporting and AI both need.",
    problem:
      "Dashboards and models stall when source systems, pipelines, and consumers are treated as separate projects.",
    approach:
      "Map the consumer first. Then build the pipeline, the quality checks, and the serving layer those consumers share.",
    offerings: [
      "ETL",
      "Big data pipelines",
      "Warehouse and lake foundations",
      "Data quality",
      "Analytics serving",
    ],
    outcomes: [
      "One reliable path from source to consumer",
      "Shared definitions for reporting and AI",
      "A platform the internal team can extend",
    ],
    stories: [
      {
        title: "Every consumer built its own extract",
        situation:
          "Finance, operations, and a prototype model all pull from source systems differently.",
        response:
          "SDLT maps the consumers first, then builds one pipeline with quality checks.",
      },
      {
        title: "Volume grew, the nightly job did not",
        situation: "Big-data movement still depends on a brittle batch.",
        response:
          "SDLT designs the ingest, storage, and serving path so reporting and AI can keep up.",
      },
      {
        title: "The dashboard is live, the definitions are not",
        situation: "Two teams argue over the same number.",
        response:
          "SDLT puts shared definitions, lineage, and a serving layer in front of the consumers.",
      },
    ],
  },
  {
    slug: "application-delivery",
    name: "Application delivery",
    eyebrow: "Forward Deployed Engineering",
    parentSlug: "fde",
    summary: "Software shaped around the people who run the work.",
    description:
      "Forward Deployed Engineering sits with operators and product owners, then ships usable increments in the live stack across enterprise applications, CMS platforms, ecommerce, and mobile apps.",
    problem:
      "Enterprise apps, CMS platforms, ecommerce, and mobile products fail when they match a document and miss the live process.",
    approach:
      "Sit with the people who run the work, then ship the screens, states, and integrations the live process actually uses.",
    offerings: [
      "Enterprise applications",
      "CMS platforms",
      "Ecommerce",
      "Mobile apps",
      "Integrations",
    ],
    outcomes: [
      "Software that fits the operating process",
      "A maintainable system the team can own after launch",
      "Increments shipped in the live stack",
    ],
    stories: [
      {
        title: "The enterprise app matches the old process on paper",
        situation: "Operators still keep a side spreadsheet.",
        response:
          "SDLT sits with those operators and ships the screens, states, and exceptions the work actually uses.",
      },
      {
        title: "Marketing waits on a developer for every content change",
        situation: "The content team cannot publish without an engineering ticket.",
        response:
          "SDLT delivers a CMS platform the content team can run, with the integrations the rest of the estate needs.",
      },
      {
        title: "The field team works away from the desk",
        situation: "Mobile work is disconnected from the core application record.",
        response:
          "SDLT builds a mobile experience connected to the same services as the core application, so the record stays consistent.",
      },
    ],
  },
];

export function getOfferingBySlug(slug: string) {
  return offeringPages.find((offering) => offering.slug === slug);
}
