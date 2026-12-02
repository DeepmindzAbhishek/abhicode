import { studio } from "./studio";

export const founder = {
  headcount: 1,
  title: "Founder, CTO & Developer",
  description: `Sets the technical direction for ${studio.name}, shapes architecture with the team, and contributes directly to development.`,
};

export const teamRoles = [
  {
    headcount: 4,
    title: "Developers",
    description: "Build and maintain applications, APIs, and integrations. They bring designs to life and work with QA to resolve issues before release.",
  },
  {
    headcount: 2,
    title: "Design Architects",
    description: "Turn requirements into user flows, interface designs, and prototypes. They work with developers to keep the experience consistent from design through implementation.",
  },
  {
    headcount: 1,
    title: "QA Specialist",
    description: "Tests important user journeys, integrations, and edge cases. They document issues and verify fixes before release.",
  },
  {
    headcount: 1,
    title: "Project Manager",
    description: "Coordinates scope, timelines, and feedback. They help clients see what’s in progress, which decisions are needed, and what comes next.",
  },
];

export const teamHeadcount = founder.headcount + teamRoles.reduce((total, role) => total + role.headcount, 0);
