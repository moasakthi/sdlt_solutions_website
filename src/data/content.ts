import type { IconName } from "../components/ui/Icon";

type IconCopy = {
  icon: IconName;
  title: string;
  description: string;
};

/** Homepage capability cards from the approved marketing copy. */
export const capabilities: IconCopy[] = [
  {
    icon: "spark",
    title: "Custom AI Products",
    description:
      "From predictive analytics dashboards to intelligent SaaS platforms, we design, architect, and ship production-ready AI applications tailored to your users.",
  },
  {
    icon: "agents",
    title: "Workflow Automation & Agents",
    description:
      "Eliminate repetitive bottlenecks. We deploy custom AI agents and integrations that connect seamlessly with your CRM, ERP, and internal data.",
  },
  {
    icon: "compass",
    title: "AI Strategy & Modernization",
    description:
      "Not sure where to start? Our engineering team audits your data, identifies high-ROI use cases, and builds a clear, secure roadmap to adoption.",
  },
];

/** Softened trust points that avoid unverified performance claims. */
export const trustPoints = [
  { icon: "accessible" as const, label: "Accessible interfaces" },
  { icon: "shield" as const, label: "Enterprise delivery" },
  { icon: "bolt" as const, label: "Rapid deployment" },
  { icon: "ownership" as const, label: "Clear ownership" },
];

/** Story beats that explain why delivery usually stalls. */
export const challengePoints: IconCopy[] = [
  {
    icon: "compass",
    title: "The use case stays vague",
    description:
      "A promising demo never becomes an operating decision. Teams cannot name the owner, the exception path, or the result that would count as success.",
  },
  {
    icon: "database",
    title: "The data path is brittle",
    description:
      "Models and dashboards stall when source systems, pipelines, and consumers are treated as separate projects with no reliable handover.",
  },
  {
    icon: "users",
    title: "Engineering never sits with the work",
    description:
      "Requirements travel through too many handoffs. The delivered system matches the document and misses the live process.",
  },
  {
    icon: "cloud",
    title: "The platform has no run owner",
    description:
      "Cloud moves finish on paper, then cost, security, and recovery have no clear owner after cutover.",
  },
];

/** Techniques explained on the landing page. */
export const techniques: Array<IconCopy & { group: string }> = [
  {
    icon: "chat",
    group: "AI & Data",
    title: "Chatbots and assistants",
    description:
      "Conversational interfaces tied to approved knowledge, escalation paths, and the systems staff already use.",
  },
  {
    icon: "agents",
    group: "AI & Data",
    title: "Agentic workflows",
    description:
      "Multi-step agents that gather context, take bounded actions, and leave a human review point where accountability matters.",
  },
  {
    icon: "analytics",
    group: "AI & Data",
    title: "Machine learning and analytics",
    description:
      "Models and reporting that support a real decision, with evaluation criteria agreed before production use.",
  },
  {
    icon: "database",
    group: "AI & Data",
    title: "ETL, big data, and platforms",
    description:
      "Pipelines from source systems to consumers, built so analytics and AI have a trustworthy data foundation.",
  },
  {
    icon: "embed",
    group: "Forward Deployed Engineering",
    title: "Embedded delivery",
    description:
      "Engineers work beside operators and product owners, then ship increments against the live process.",
  },
  {
    icon: "apps",
    group: "Forward Deployed Engineering",
    title: "Application delivery",
    description:
      "Enterprise applications, CMS platforms, ecommerce, and mobile apps shaped around the people who run them.",
  },
  {
    icon: "cloud",
    group: "Cloud",
    title: "Landing zones and migration",
    description:
      "AWS, Azure, and GCP foundations, wave planning, and cutover paths that keep the run model intact.",
  },
  {
    icon: "lock",
    group: "Cloud",
    title: "Secure operations",
    description:
      "Cost, security, recovery, and monitoring practices the internal team can own after go-live.",
  },
];

/** Five-step method adapted for AI, data, FDE, and cloud work. */
export const methodSteps = [
  {
    step: "01",
    icon: "compass" as const,
    title: "Discovery & Strategy",
    description:
      "We align on business goals, map high-impact use cases, and define a clear architecture across AI, data, engineering, and cloud.",
    outcome: "A named outcome, owner, and delivery path.",
  },
  {
    step: "02",
    icon: "layers" as const,
    title: "Solution Design",
    description:
      "We shape workflows, data paths, application experience, and cloud foundations before production build begins.",
    outcome: "A design the operators and engineers can both test.",
  },
  {
    step: "03",
    icon: "flask" as const,
    title: "Prototype & Validate",
    description:
      "We build interactive prototypes and technical proofs so stakeholders can test the approach early.",
    outcome: "Evidence before a full production commitment.",
  },
  {
    step: "04",
    icon: "workflow" as const,
    title: "Build & Integrate",
    description:
      "We deliver AI pipelines, data platforms, applications, and cloud environments in usable increments.",
    outcome: "Working software in the live stack, not a side track.",
  },
  {
    step: "05",
    icon: "rocket" as const,
    title: "Launch & Operate",
    description:
      "We test, secure, deploy, and monitor the system, then hand over with a path to the next release.",
    outcome: "A system your team can run after we step back.",
  },
] as const;

/** Trust pillars used on the landing page. */
export const trustPillars: IconCopy[] = [
  {
    icon: "ownership",
    title: "You keep the system",
    description:
      "Clean, maintainable code and full ownership of models, data paths, and intellectual property.",
  },
  {
    icon: "users",
    title: "A person stays accountable",
    description:
      "AI workflows keep a human review point. The goal is adoption, not a black box nobody can operate.",
  },
  {
    icon: "handover",
    title: "Handover is part of delivery",
    description:
      "Runbooks, operating context, and a next-release path are delivered with the system, not after it.",
  },
  {
    icon: "accessible",
    title: "Built for real users",
    description:
      "High-contrast, accessible interfaces paired with backend engineering the operations team can trust.",
  },
];

/** Value points used on Home and About. */
export const values = [
  {
    title: "Built for both light and dark realities",
    description:
      "High-contrast user experiences paired with rock-solid backend engineering.",
  },
  {
    title: "Zero fluff, 100% ownership",
    description:
      "You get clean, maintainable code and full ownership of your models and intellectual property.",
  },
  {
    title: "Designed for humans",
    description:
      "AI is only as good as its adoption. Every solution we build is shaped for modern usability and accessible interfaces.",
  },
] as const;
