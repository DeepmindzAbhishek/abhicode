export type TeamMember = {
  id: string;
  name?: string;
  title: string;
  description: string;
};

export const founder: TeamMember = {
  id: "founder",
  title: "Founder, CTO & Developer",
  description: "Leads technical strategy and architecture, and contributes directly to development.",
};

export const teamGroups: readonly { title: string; members: readonly TeamMember[] }[] = [
  {
    title: "Engineering",
    members: [
      {
        id: "ai-specialist",
        title: "AI Specialist",
        description: "Builds and evaluates AI features for voice, documents, and workflow automation.",
      },
      {
        id: "fde",
        title: "Forward Deployed Engineer (FDE)",
        description: "Works with clients to integrate and deploy software in their operating environment.",
      },
      {
        id: "senior-software-developer",
        title: "Senior Software Developer",
        description: "Leads complex implementation work and reviews code for reliability and maintainability.",
      },
      {
        id: "software-developer",
        title: "Software Developer",
        description: "Builds application features, APIs, and integrations.",
      },
    ],
  },
  {
    title: "Design",
    members: [
      {
        id: "design-architect-1",
        title: "Design Architect",
        description: "Maps user journeys and turns requirements into workflows and prototypes.",
      },
      {
        id: "design-architect-2",
        title: "Design Architect",
        description: "Designs interfaces and reusable components that keep the product consistent.",
      },
    ],
  },
  {
    title: "Quality & Delivery",
    members: [
      {
        id: "qa-specialist",
        title: "QA Specialist",
        description: "Tests key workflows, catches issues, and verifies fixes.",
      },
      {
        id: "project-manager",
        title: "Project Manager",
        description: "Coordinates scope, timelines, and client feedback.",
      },
    ],
  },
];

export const teamHeadcount = 1 + teamGroups.reduce((total, group) => total + group.members.length, 0);
