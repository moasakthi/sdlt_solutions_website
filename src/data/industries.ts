import type { Story } from "./stories";

export type FeaturedArticle = {
  eyebrow: string;
  title: string;
  summary: string;
  href: string;
  published: string;
};

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  challenges: string[];
  approach: string;
  solutions: string[];
  useCases: string[];
  techniques: string[];
  firstConversation: string;
  stories: Story[];
  featuredArticle?: FeaturedArticle;
};

/** Industry pages linked from the Industries dropdown. */
export const industries: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial services",
    summary:
      "AI, data, and cloud delivery for banks, insurers, and fintech teams that need control as well as speed.",
    description:
      "We help financial organisations modernise decisioning, operations, and customer journeys without losing auditability, security, or ownership of the systems that run the business.",
    challenges: [
      "Legacy cores that slow product and data change",
      "Manual review work across onboarding, claims, and operations",
      "Cloud moves that must stay secure and explainable",
    ],
    approach:
      "We start with the regulated workflow, then add data platforms, assisted decisioning, and cloud foundations that operations and risk teams can run.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "Assisted onboarding review",
      "Claims and operations queues",
      "Explainable decision support",
      "Secure cloud landing zones",
    ],
    techniques: [
      "Human-reviewed agents",
      "Audit-friendly data paths",
      "Controlled cloud migration",
    ],
    firstConversation:
      "Which regulated workflow is slow, and who must remain accountable?",
    stories: [
      {
        title: "Onboarding review is a manual pile",
        situation: "Documents, checks, and exceptions sit across inboxes.",
        response:
          "SDLT builds an assisted review path with a named owner and an audit trail.",
      },
      {
        title: "Claims or operations queues stall on missing context",
        situation: "Handlers open several systems to decide the next step.",
        response:
          "SDLT joins the data path and keeps a person accountable for the decision.",
      },
      {
        title: "A cloud move must stay explainable",
        situation: "Security and recovery cannot be reconstructed after cutover.",
        response:
          "SDLT designs the landing zone and the run model before the regulated workload moves.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary:
      "Practical systems for providers and health organisations that need reliable data and usable digital workflows.",
    description:
      "Healthcare teams need software that respects clinical and operational reality. We build the data paths, applications, and cloud environments that support care delivery and administration.",
    challenges: [
      "Fragmented records and reporting",
      "Staff time lost to repetitive administrative work",
      "Platforms that are hard to change after go-live",
    ],
    approach:
      "We work with the operating process first, then deliver the data, application, and cloud pieces that staff can actually use.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "Operational reporting across fragmented records",
      "Staff assistants for administrative work",
      "Scheduling and referral workflows",
      "Platforms that can change after go-live",
    ],
    techniques: [
      "Data platforms",
      "Usable applications",
      "Cloud foundations with a named run owner",
    ],
    firstConversation:
      "Where is staff time lost, and which records does the workflow depend on?",
    stories: [
      {
        title: "Reporting waits on fragmented records",
        situation: "Operational teams rebuild the same view from several sources.",
        response:
          "SDLT builds the data path that supports administration and care operations.",
      },
      {
        title: "Staff time goes to repetitive administration",
        situation:
          "Scheduling, referrals, and status chasing interrupt the working day.",
        response:
          "SDLT delivers workflows and assistants that keep a person in control of exceptions.",
      },
      {
        title: "The platform is hard to change after go-live",
        situation: "A small process change becomes a project.",
        response:
          "SDLT ships applications and cloud foundations the internal team can extend.",
      },
    ],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & ecommerce",
    summary:
      "Commerce, content, and customer operations systems that stay aligned from catalog to fulfilment.",
    description:
      "Retail teams need a joined-up view of demand, inventory, content, and customer service. We build the applications, data flows, and cloud capacity behind that journey.",
    challenges: [
      "Disconnected storefront, content, and operations tools",
      "Slow reporting on demand and fulfilment",
      "Customer service load during peak periods",
    ],
    approach:
      "We map the buyer and operator journeys, then deliver the commerce, data, and automation pieces as one operating system.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "Catalog and content operations",
      "Demand and fulfilment reporting",
      "Customer-service assistants during peak periods",
      "Commerce applications aligned with operations",
    ],
    techniques: [
      "Application delivery",
      "Data platforms",
      "Chatbots tied to order and inventory systems",
    ],
    firstConversation:
      "Which handoff between storefront, content, and fulfilment is currently manual?",
    stories: [
      {
        title: "Catalog, content, and operations disagree",
        situation: "A product change lands in one tool and not the others.",
        response:
          "SDLT maps the buyer and operator journeys, then joins the applications and data flows.",
      },
      {
        title: "Peak periods overload customer service",
        situation: "The same order and delivery questions repeat.",
        response:
          "SDLT builds an assistant tied to order and inventory systems, with escalation to staff.",
      },
      {
        title: "Demand and fulfilment reporting arrives late",
        situation: "Merchandising and operations work from yesterday’s extract.",
        response:
          "SDLT builds the pipeline and the view those teams use to act.",
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary:
      "Operational data, plant applications, and cloud foundations for teams that run production every day.",
    description:
      "Manufacturers need systems that connect planning, production, quality, and service. We help turn operational data into usable workflows and modern platforms.",
    challenges: [
      "Shop-floor data that never reaches planning teams",
      "Custom applications that are expensive to maintain",
      "Infrastructure that cannot scale with new plants or products",
    ],
    approach:
      "We start with the production decision that matters, then connect the data, applications, and cloud estate around it.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "Shop-floor data reaching planning teams",
      "Quality and service workflows",
      "Plant applications that are cheaper to maintain",
      "Cloud capacity for new plants or products",
    ],
    techniques: ["ETL and analytics", "Embedded engineering", "Cloud operations"],
    firstConversation:
      "Which production decision still waits on a spreadsheet or a delayed report?",
    stories: [
      {
        title: "Shop-floor data never reaches planning",
        situation: "Production knows the issue before the plan does.",
        response:
          "SDLT connects the operational data path to the people who schedule and promise.",
      },
      {
        title: "A custom plant application is expensive to maintain",
        situation: "Small changes wait on the original builder.",
        response:
          "SDLT rebuilds or extends the application around the live process and leaves it maintainable.",
      },
      {
        title: "A new plant or product line needs capacity",
        situation: "Infrastructure was sized for the old estate.",
        response:
          "SDLT designs the cloud foundation and the operating habits that let the estate grow with a named owner.",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    summary:
      "Visibility, automation, and resilient platforms for teams that move goods and information under time pressure.",
    description:
      "Logistics operations depend on timely data and reliable systems. We build the tracking, exception handling, and cloud foundations that keep the network moving.",
    challenges: [
      "Limited visibility across partners and handoffs",
      "Exception handling that still depends on spreadsheets",
      "Platforms that struggle during volume spikes",
    ],
    approach:
      "We focus on the operational bottleneck, then deliver the data, workflow, and cloud changes that reduce delay.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "Visibility across partners and handoffs",
      "Exception handling beyond spreadsheets",
      "Tracking workflows",
      "Platforms that hold during volume spikes",
    ],
    techniques: [
      "Data platforms",
      "Operational applications",
      "Cloud reliability and recovery",
    ],
    firstConversation:
      "Where does the network lose time, and which exception still depends on a person chasing status?",
    stories: [
      {
        title: "Visibility drops at the partner handoff",
        situation: "Status lives in calls and spreadsheets.",
        response:
          "SDLT builds the tracking path and the exception view operators use under time pressure.",
      },
      {
        title: "Exceptions are handled in inboxes",
        situation: "Delay, damage, and missed slots have no shared queue.",
        response:
          "SDLT delivers a workflow that captures the exception, the owner, and the next action.",
      },
      {
        title: "Volume spikes expose a fragile platform",
        situation: "The system holds on a normal day and struggles at peak.",
        response:
          "SDLT strengthens the cloud run model, recovery path, and the monitoring the team can own.",
      },
    ],
  },
  {
    slug: "technology",
    name: "Technology",
    summary:
      "Product engineering, data platforms, and cloud operations for software companies that need to ship and scale.",
    description:
      "Technology teams often need extra delivery capacity, a stronger data foundation, or a cleaner cloud operating model. We embed with the product and platform teams to get that work live.",
    challenges: [
      "Roadmaps blocked by platform or data debt",
      "AI features that never leave the prototype stage",
      "Cloud cost, security, or reliability without a clear owner",
    ],
    approach:
      "We join the existing team, ship increments in the live stack, and leave a system the product organisation can own.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "AI features that leave the prototype stage",
      "Data foundations for product teams",
      "Extra delivery capacity",
      "Cloud cost and security with a named owner",
    ],
    techniques: [
      "Forward Deployed Engineering",
      "AI evaluation",
      "Cloud run model",
    ],
    firstConversation:
      "Which roadmap item is blocked by platform, data, or delivery capacity?",
    stories: [
      {
        title: "An AI feature never leaves the prototype",
        situation: "The demo works, the product path does not.",
        response:
          "SDLT names the user decision, the evaluation bar, and the review point, then ships it in the live stack.",
      },
      {
        title: "Roadmap work is blocked by data debt",
        situation: "Product teams wait on extracts and unclear definitions.",
        response:
          "SDLT builds the platform those teams can consume without a side project for every feature.",
      },
      {
        title: "Cloud cost, security, or reliability has no owner",
        situation: "The estate grew faster than the operating model.",
        response:
          "SDLT puts landing-zone practice, monitoring, and a runbook in the hands of the platform team.",
      },
    ],
  },
  {
    slug: "telecom",
    name: "Telecom",
    summary:
      "Domain-aware AI, data paths, and cloud delivery for operators that need assistants to work inside live OSS, BSS, and care workflows.",
    description:
      "Telecom teams manage subscriber care, network operations, and field work across fragmented systems. We help move AI from a promising demo into a supervised assistant that can read the live context and leave a person accountable for the next action.",
    challenges: [
      "Subscriber, billing, fault, and playbook context sitting in separate systems",
      "Care and NOC teams losing time to repetitive lookups",
      "Generic assistants that break down on telecom terminology and multi-step diagnostics",
    ],
    approach:
      "We start with one high-friction telecom workflow, connect the approved sources, and ship a grounded assistant with evaluation, guardrails, and a named owner.",
    solutions: ["AI & Data", "Forward Deployed Engineering", "Cloud"],
    useCases: [
      "Customer care copilot",
      "NOC and network operations assistant",
      "Field and technical ops support",
      "Moving a telecom AI proof of concept into production",
    ],
    techniques: [
      "Grounded retrieval across OSS and BSS",
      "Human-reviewed assistant workflows",
      "Cloud deployment with operator data control",
    ],
    firstConversation:
      "Which care, NOC, or field workflow still depends on swivel-chair lookups, and who remains accountable for the answer?",
    stories: [
      {
        title: "A care agent rebuilds the subscriber story by hand",
        situation:
          "Plan, billing, outage, and ticket history sit in different screens.",
        response:
          "SDLT builds a care assistant that gathers the approved context and leaves the agent accountable for the reply.",
      },
      {
        title: "A NOC queue fills with alarms and scattered runbooks",
        situation:
          "Engineers spend the first minutes of an incident finding the right playbook.",
        response:
          "SDLT connects alarm context to the approved runbook and keeps a person in the triage decision.",
      },
      {
        title: "A telecom AI demo never reaches the live stack",
        situation:
          "The proof of concept works in a workshop and then meets OSS, BSS, and policy constraints.",
        response:
          "SDLT scopes one production workflow, wires the integrations, and hands over a system the operator team can run.",
      },
    ],
    featuredArticle: {
      eyebrow: "LinkedIn article",
      title:
        "Moving Telecom AI from Proof-of-Concept to Production: Inside the Telecom AI Assistant Accelerator",
      summary:
        "Why off-the-shelf chatbots fail in telecom, and how an accelerator-led engineering approach helps operators take a domain-aware assistant into production.",
      href: "https://www.linkedin.com/pulse/moving-telecom-ai-from-proof-of-concept-production-inside-ybocc",
      published: "31 Dec 2026",
    },
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
