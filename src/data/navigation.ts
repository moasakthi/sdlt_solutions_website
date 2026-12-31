export type NavChild = {
  label: string;
  to: string;
};

export type NavItem = {
  label: string;
  to: string;
  children: NavChild[];
};

/** Primary header menus and their dropdown items. */
export const navItems: NavItem[] = [
  {
    label: "Solutions",
    to: "/solutions",
    children: [
      { label: "All solutions", to: "/solutions" },
      { label: "AI & Data", to: "/solutions/ai-data" },
      { label: "Forward Deployed Engineering", to: "/solutions/fde" },
      { label: "Cloud", to: "/solutions/cloud" },
      { label: "Chatbots & Agents", to: "/solutions/chatbots-agents" },
      { label: "Data platforms", to: "/solutions/data-platforms" },
      { label: "Application delivery", to: "/solutions/application-delivery" },
    ],
  },
  {
    label: "Industries",
    to: "/industries",
    children: [
      { label: "All industries", to: "/industries" },
      { label: "Financial services", to: "/industries/financial-services" },
      { label: "Healthcare", to: "/industries/healthcare" },
      { label: "Retail & ecommerce", to: "/industries/retail-ecommerce" },
      { label: "Manufacturing", to: "/industries/manufacturing" },
      { label: "Logistics", to: "/industries/logistics" },
      { label: "Technology", to: "/industries/technology" },
      { label: "Telecom", to: "/industries/telecom" },
    ],
  },
  {
    label: "Insights",
    to: "/insights",
    children: [
      { label: "All insights", to: "/insights" },
      { label: "Articles", to: "/insights?type=article" },
      { label: "Case studies", to: "/insights?type=case-study" },
      { label: "Delivery playbooks", to: "/insights?type=playbook" },
      { label: "Company news", to: "/insights?type=news" },
    ],
  },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "Our story", to: "/about" },
      { label: "Methodology", to: "/about#methodology" },
      { label: "Why SDLT", to: "/about#why-sdlt" },
      { label: "Leadership", to: "/about/leadership" },
      { label: "Contact", to: "/contact" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
];
