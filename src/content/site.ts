import { projects, studio } from "./studio";

export const pages = [
  { path: "/", title: "Home", description: "Abhi-Code builds custom software, voice AI, and workflow automation for teams running complex operations." },
  { path: "/work/", title: "Work", description: "Browse our engineering experience and projects in development, including driving test automation, conversation intelligence, and reporting infrastructure." },
  { path: "/expertise/", title: "Expertise", description: "Explore software engineering, enterprise automation, system integrations, data engineering, and cloud services." },
  { path: "/ai/", title: "AI Solutions", description: "Explore voice assistants, conversation analytics, document search, and AI workflows with human review and monitoring." },
  { path: "/industries/", title: "Industries", description: "See where we apply software and automation across government, mobility, contact centers, SaaS, and other industries." },
  { path: "/process/", title: "Process", description: "See how we scope, design, build, test, and deploy software alongside your team." },
  { path: "/about/", title: "About Us", description: "Meet the nine-person team behind Abhi-Code, including engineering, design, QA, and project management." },
  { path: "/contact/", title: "Contact", description: "Tell us about your software, AI, or automation project and request an intro call." },
] as const;

export type PagePath = (typeof pages)[number]["path"];

export const projectPath = (id: string) => `/work/${encodeURIComponent(id)}/`;

export const routes = [
  ...pages,
  ...projects.map(({ id, title, summary }) => ({ path: projectPath(id), title, description: summary })),
];

export function pageTitle(title: string) {
  return title === "Home" ? `${studio.name} | Software & AI Engineering` : `${title} | ${studio.name}`;
}

export const featuredProjectIds = [
  "intelligent-driving-automation",
  "conversation-intelligence",
  "enterprise-data-platform",
];

export const aiCapabilities = [
  {
    title: "Conversation intelligence",
    description: "Turn call recordings into searchable transcripts, configurable quality reviews, and reports on recurring customer issues.",
    detail: "For contact center leads and quality teams that need to review conversations at scale.",
    projectId: "conversation-intelligence",
  },
  {
    title: "Conversational voice AI",
    description: "Use voice assistants to answer routine questions, collect structured information, and hand off exceptions to a person.",
    detail: "For customer-facing teams with repetitive calls or multilingual service needs.",
    projectId: "voice-ai",
  },
  {
    title: "AI for meetings",
    description: "Explore a shared workspace for meeting transcripts, summaries, decisions, and action items.",
    detail: "For operations and product teams that need a searchable record of what was agreed.",
    projectId: "meeting-intelligence",
  },
  {
    title: "Document and knowledge assistants",
    description: "Build assistants that retrieve internal documents, point users to source material, and help extract information for review.",
    detail: "For teams working across policies, support articles, or large document collections.",
  },
  {
    title: "AI workflow automation",
    description: "Connect models to the systems your team already uses for classification, routing, and routine processing with approval steps where needed.",
    detail: "For operations teams that want to reduce manual work while keeping exceptions visible.",
    projectId: "workflow-automation",
  },
  {
    title: "AI service monitoring",
    description: "Track provider availability, usage, and failures so the team can intervene when an AI-dependent workflow is interrupted.",
    detail: "For engineering teams running AI features in production.",
    projectId: "ai-service-monitoring",
  },
];

export const aiDelivery = [
  { title: "Choose a workflow", description: "Define the users, inputs, expected decisions, and the cost of getting them wrong." },
  { title: "Test with representative examples", description: "Evaluate useful outputs, unclear requests, and failure cases before expanding the rollout." },
  { title: "Support the people using it", description: "Plan access by role, readable interfaces, approval steps, and a human handoff when the workflow calls for one." },
  { title: "Measure and maintain", description: "Agree on quality metrics, monitor latency and usage costs, and review failures after launch." },
];
