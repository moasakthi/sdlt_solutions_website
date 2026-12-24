export type InsightType = "article" | "case-study" | "playbook" | "news";

export type Insight = {
  slug: string;
  type: InsightType;
  title: string;
  summary: string;
  body: string[];
};

export const insightTypeLabels: Record<InsightType, string> = {
  article: "Article",
  "case-study": "Case study",
  playbook: "Delivery playbook",
  news: "Company news",
};

export const insightListingCopy: Record<
  "all" | InsightType,
  { title: string; description: string; pageTitle: string }
> = {
  all: {
    pageTitle: "Insights",
    title: "Notes from delivery, operations, and launch.",
    description:
      "Short writing on how AI, applications, and cloud work actually reach an operating team.",
  },
  article: {
    pageTitle: "Articles",
    title: "Start with the decision, the data path, and the owner.",
    description:
      "Arguments for building AI and platform work around a real operating decision and a person who remains accountable.",
  },
  "case-study": {
    pageTitle: "Case studies",
    title: "Delivery stories written as operating situations.",
    description:
      "These pieces describe the method and the shape of the work. They use illustrative situations, with no invented client names or results.",
  },
  playbook: {
    pageTitle: "Delivery playbooks",
    title: "Sequences a team can inspect before and after launch.",
    description:
      "Practical playbooks for assistants, cloud moves, and the handover that lets an internal team run the system.",
  },
  news: {
    pageTitle: "Company news",
    title: "Public notes from SDLT Solutions.",
    description:
      "Company updates on the offer, the site, and how to start a discovery conversation.",
  },
};

/** Insight library used by listing, filters, and detail pages. */
export const insights: Insight[] = [
  {
    slug: "from-ai-pilot-to-operating-workflow",
    type: "article",
    title: "From AI pilot to operating workflow",
    summary:
      "Why useful AI work starts with the decision, the data path, and the person who remains accountable.",
    body: [
      "Many AI pilots look convincing in a demo and then stall when they meet a real queue, a real exception, or a real owner. The missing piece is rarely the model alone. It is the operating path around the model.",
      "A durable workflow names the decision, the data it needs, the review point, and the measure of success. Once those are clear, chatbots, agents, and machine learning have somewhere to live.",
      "SDLT treats that path as part of the product. The goal is a system the team can run after launch, not a prototype that only works in a workshop.",
    ],
  },
  {
    slug: "why-the-data-path-decides-ai-go-live",
    type: "article",
    title: "Why the data path decides whether AI can go live",
    summary:
      "Assistants and models stall when source systems, pipelines, and consumers are treated as separate projects.",
    body: [
      "An AI experience is only as reliable as the facts it can reach. If reporting, operations, and the model each keep a private extract, the live answer will drift from the operating truth.",
      "The useful sequence is to name the consumer, repair the path from source to that consumer, then place the assistant or model on the same foundation.",
      "That is why SDLT treats data platforms as part of AI delivery. The model, the dashboard, and the staff workflow should see the same record.",
    ],
  },
  {
    slug: "human-review-is-part-of-the-product",
    type: "article",
    title: "Human review is part of the product",
    summary:
      "A review point keeps accountability visible when an assistant or agent meets a live exception.",
    body: [
      "Automation earns trust when a person can see what the system did, why it did it, and where to step in. A hidden handoff leaves the operations team with the risk and none of the context.",
      "SDLT designs the review point with the workflow: which decisions stay with a person, which actions an agent may take, and how an exception returns to the queue.",
      "Adoption follows from that clarity. Staff use a system they can supervise.",
    ],
  },
  {
    slug: "embedded-delivery-for-live-operations",
    type: "case-study",
    title: "Embedded delivery for live operations",
    summary:
      "How Forward Deployed Engineering shortens the gap between the people who own the problem and the people who ship the system.",
    body: [
      "When requirements travel through too many handoffs, the delivered system often matches the document and misses the work. Forward Deployed Engineering puts SDLT engineers with the operators and product owners who feel that gap every day.",
      "The engagement starts in the live process: the screens, exceptions, and decisions that already exist. Increments are shipped against that reality, then handed over with the context the internal team needs.",
      "The result is production software shaped by the operation it is meant to support.",
    ],
  },
  {
    slug: "data-platform-built-around-the-consumer",
    type: "case-study",
    title: "A data platform built around the consumer",
    summary:
      "How a shared pipeline replaces private extracts and gives reporting and AI the same operating facts.",
    body: [
      "The situation starts with several teams rebuilding the same view. Finance, operations, and a prototype model each pull from source systems on their own schedule.",
      "SDLT maps the consumers first, then builds one path with quality checks, shared definitions, and a serving layer those consumers can use.",
      "The team keeps a platform it can extend. New reports and AI use cases start from the same foundation.",
    ],
  },
  {
    slug: "cloud-move-that-kept-the-run-model",
    type: "case-study",
    title: "A cloud move that kept the run model intact",
    summary:
      "How landing-zone design, wave planning, and a named run owner keep a migration operable after cutover.",
    body: [
      "The situation starts when workloads are ready to move and the operating model is still a slide. Identity, recovery, cost, and alerting have no named owner.",
      "SDLT designs the landing zone first, then migrates in controlled waves. Each wave has a cutover path and a rollback path.",
      "After go-live, the internal team keeps the runbook: how to watch the estate, change it, and recover it.",
    ],
  },
  {
    slug: "cloud-migration-without-losing-the-run-model",
    type: "playbook",
    title: "Cloud migration without losing the run model",
    summary:
      "A practical sequence for landing zones, wave planning, and the operating habits that keep AWS, Azure, or GCP reliable after cutover.",
    body: [
      "A migration is unfinished if the new platform has no owner for cost, security, or recovery. The landing zone and the run model need to exist before the first major wave moves.",
      "We plan migrations in controlled waves: foundations, low-risk workloads, then the systems that carry the business. Each wave has a cutover path and a rollback path.",
      "After go-live, the useful artefact is the runbook. Teams should know how to watch the estate, change it, and recover it without waiting for the original project team.",
    ],
  },
  {
    slug: "from-chatbot-brief-to-supervised-assistant",
    type: "playbook",
    title: "From chatbot brief to supervised assistant",
    summary:
      "A sequence for approved knowledge, escalation, evaluation, and the human review point.",
    body: [
      "Start with the request the user actually makes. Name the approved sources, the systems the assistant may read, and the point where a person takes over.",
      "Build a narrow first release. Evaluate it against real requests, including the exceptions. Keep a log the operations team can inspect.",
      "Go live only when escalation, ownership, and the measure of success are clear. The assistant is then a supervised part of the operation.",
    ],
  },
  {
    slug: "handover-checklist-for-a-system-your-team-will-run",
    type: "playbook",
    title: "Handover checklist for a system your team will run",
    summary:
      "The artefacts that should travel with launch: operating context, runbook, ownership, and the next-release path.",
    body: [
      "Handover starts before launch. Name the owner, the watch points, and the recovery path while the system is still being built.",
      "The useful pack includes architecture notes, operating context, known exceptions, access, and a runbook the internal team can follow.",
      "Close with the next-release path. The team should know what can change, who can change it, and where SDLT can still help.",
    ],
  },
  {
    slug: "sdlt-solutions-website-launch",
    type: "news",
    title: "SDLT Solutions launches its new company site",
    summary:
      "The public site now presents Solutions, Industries, Insights, and the delivery approach behind the work.",
    body: [
      "SDLT Solutions has launched a new company website for sdltsolutions.com. The site introduces the current offer: AI & Data, Forward Deployed Engineering, and Cloud on AWS, Azure, and GCP.",
      "Visitors can explore industry pages, read short insights, and start a discovery conversation by email, phone, or WhatsApp.",
      "The site is a static marketing experience. Enquiries can start at divya@sdltsolutions.com. Phone and WhatsApp details will be published when those channels are confirmed.",
    ],
  },
  {
    slug: "the-current-offer",
    type: "news",
    title: "The current offer: AI & Data, Forward Deployed Engineering, and Cloud",
    summary:
      "SDLT Solutions focuses on three delivery paths that can start as a specialist piece or a joined-up programme.",
    body: [
      "AI & Data covers chatbots, agents, machine learning, ETL, big data, and analytics. Forward Deployed Engineering puts SDLT engineers with the people who own the work. Cloud covers architecture, migration, and operations on AWS, Azure, and GCP.",
      "Specialist pages for Chatbots & Agents, Data platforms, and Application delivery sit under those three paths.",
      "Every engagement is scoped around a named outcome, a delivery path, and a handover the client team can run.",
    ],
  },
  {
    slug: "how-to-start-a-discovery-conversation",
    type: "news",
    title: "How to start a discovery conversation",
    summary:
      "Share the operational challenge, the systems already in play, the owner of the work, and the result that would count as success.",
    body: [
      "A useful first conversation names the work as it happens today. Which queue, report, or platform is slow? Who owns the decision? Which systems already hold the facts?",
      "SDLT uses that context to recommend a solution path across AI & Data, Forward Deployed Engineering, Cloud, or a joined-up programme.",
      "Start by email at divya@sdltsolutions.com. Phone and WhatsApp will be published when those channels are confirmed.",
    ],
  },
];

export function getInsightBySlug(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}

export function getInsightsByType(type?: string | null) {
  if (!type || !(type in insightTypeLabels)) {
    return insights;
  }

  return insights.filter((insight) => insight.type === type);
}

export function getInsightListingCopy(type?: string | null) {
  if (type && type in insightTypeLabels) {
    return insightListingCopy[type as InsightType];
  }

  return insightListingCopy.all;
}
