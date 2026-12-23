export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  outcomes: string[];
  capabilities: string[];
};

/** Product catalog used by listing and detail pages. */
export const products: Product[] = [
  {
    slug: "ai-agent-factory",
    name: "AI Agent Factory",
    eyebrow: "Human-in-the-Loop agents",
    summary:
      "Design, evaluate, and operate production agents with people still in control of high-risk decisions.",
    description:
      "AI Agent Factory is for teams that want agents in live operations, not only in a demo. It gives you a way to define agent roles, set review gates, and keep a person accountable when the work touches customers, money, or regulated processes.",
    problem:
      "Most agent pilots stall because nobody can say who reviews the output, what happens when the agent is wrong, or how quality is judged after launch.",
    approach:
      "We start with the decision the agent is allowed to make, then design the Human-in-the-Loop checkpoints, evaluation set, and operating rhythm around that decision.",
    outcomes: [
      "Agents that can act quickly without removing human accountability",
      "Clear review gates for sensitive or regulated workflows",
      "A path from prototype agent to governed production use",
    ],
    capabilities: [
      "Agent role and decision design",
      "Human-in-the-Loop review flows",
      "Evaluation and quality checks",
      "Live monitoring for production agents",
    ],
  },
  {
    slug: "agentgraph",
    name: "AgentGraph",
    eyebrow: "Enterprise agentic applications",
    summary:
      "One runtime to compose agents, connect MCP tools, govern access, and run the work.",
    description:
      "AgentGraph is the enterprise layer for agentic applications. Teams compose agent graphs, register MCP tools, separate environments, and operate workloads from one place instead of a pile of disconnected experiments.",
    problem:
      "Agent work often lives in notebooks, chat windows, and one-off scripts. That is hard to govern, hard to reuse, and hard to run as a real application.",
    approach:
      "AgentGraph treats agents, tools, and permissions as a graph. You design the flow, connect the systems, and run it with access control and operational visibility.",
    outcomes: [
      "Multi-agent workflows composed in one graph",
      "Enterprise tools connected through MCP",
      "Governed access, runtime, and operational visibility",
    ],
    capabilities: [
      "Structured agent graph design",
      "MCP tool registration and execution",
      "Access control and environment separation",
      "Runtime operations for agent workloads",
    ],
  },
  {
    slug: "domain-driven-accelerators",
    name: "Domain Driven Accelerators",
    eyebrow: "Ready-to-adapt domain kits",
    summary:
      "Start from a proven domain model, workflow, API, and UI shell instead of a blank repository.",
    description:
      "Domain Driven Accelerators are starter kits for common business domains: customer operations, order-to-cash, claims, and inventory. Each kit carries the language, workflows, and screens of that domain, then leaves room for Agent Factory or AgentGraph when the work needs intelligent automation.",
    problem:
      "Teams lose months rebuilding the same domain foundations: entities, states, operator screens, and integration points that already exist in similar businesses.",
    approach:
      "We begin with the bounded context and the operator journey, then adapt the kit to your rules. Agents are added after the domain is stable, not before.",
    outcomes: [
      "Faster launch from a proven domain model",
      "Shared business language across product and engineering",
      "A stable core that can take agents later without a rewrite",
    ],
    capabilities: [
      "Bounded-context domain models",
      "Workflow and API starter packs",
      "UI shells for core operator journeys",
      "Extension points for agents and MCP tools",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
