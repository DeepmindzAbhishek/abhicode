// export const studio = {
//   name: "Abhi-Code",
//   email: "hello@abhicode.in",
// };

// export const navigation = [
//   { href: "#work", label: "Work" },
//   { href: "#services", label: "Services" },
//   { href: "#industries", label: "Industries" },
//   { href: "#process", label: "Process" },
// ];

// type Project = {
//   id: string;
//   title: string;
//   category: string;
//   summary: string;
//   brief: string;
//   approach: string;
//   deliverables: readonly string[];
//   status: "Concept" | "Client project";
// };

// export const projects: readonly Project[] = [
//   {
//     id: "northstar",
//     title: "Northstar",
//     category: "SaaS · Product design",
//     summary: "A workspace that helps small product teams turn scattered feedback into clear priorities.",
//     brief: "Product teams collect feedback across meetings, chat threads, and spreadsheets. Northstar explores a single place to review requests and decide what belongs on the roadmap.",
//     approach: "Bring incoming feedback into one inbox, group related requests, and give teammates a clear view of what’s planned and why.",
//     deliverables: ["Feedback inbox", "Roadmap dashboard", "Onboarding flow"],
//     status: "Concept",
//   },
//   {
//     id: "sunday",
//     title: "Sunday Supply",
//     category: "Retail · E-commerce",
//     summary: "A boutique storefront for thoughtfully made home goods and everyday essentials.",
//     brief: "Give a small homewares brand a storefront that makes it easy to browse collections and understand what makes each product worth buying.",
//     approach: "Pair a warm identity with editorial product pages, clear materials and care information, and a streamlined path from discovery to checkout.",
//     deliverables: ["Visual identity", "Product collections", "Mobile storefront"],
//     status: "Concept",
//   },
//   {
//     id: "ground",
//     title: "Common Ground",
//     category: "Community · Web design",
//     summary: "A community hub for finding local events, workshops, and ways to get involved.",
//     brief: "A neighborhood organization needs one home for its programming, volunteer opportunities, and practical visitor information.",
//     approach: "Make the next event easy to find, give each program a clear page, and simplify sign-ups for first-time visitors.",
//     deliverables: ["Events calendar", "Program pages", "Volunteer sign-up"],
//     status: "Concept",
//   },
// ];

// export const services = [
//   {
//     title: "Websites & storefronts",
//     description: "Explain what you do, build trust, and give visitors a clear path to enquire or buy.",
//     examples: "Business websites, campaign pages, and e-commerce",
//   },
//   {
//     title: "Brand identity",
//     description: "Give your business a consistent look and voice across the places customers meet you.",
//     examples: "Visual identity, art direction, and brand guidelines",
//   },
//   {
//     title: "Product design & development",
//     description: "Make complex workflows easier to use, from the first prototype to a working product.",
//     examples: "MVPs, dashboards, and customer portals",
//   },
// ];

// export const industries = [
//   { title: "Startups & SaaS", description: "Launch pages, product onboarding, and dashboards." },
//   { title: "Retail & e-commerce", description: "Storefronts, product storytelling, and collection pages." },
//   { title: "Professional services", description: "Service websites, enquiry flows, and case-study libraries." },
//   { title: "Community & education", description: "Program directories, event calendars, and registration flows." },
// ];

// export const process = [
//   { title: "Discovery", description: "Talk through your goals, audience, scope, and timing." },
//   { title: "Design", description: "Review the direction and key screens before development." },
//   { title: "Build & review", description: "Try the working site and give feedback before launch." },
//   { title: "Launch & handover", description: "Get the site live and see how to keep it up to date." },
// ];




export const studio = {
  name: "Abhi-Code",
  email: "asbhishek4349@gmail.com",
};

export const navigation = [
  { href: "#work", label: "Our Work" },
  { href: "#services", label: "Expertise" },
  { href: "#industries", label: "Industries" },
  { href: "#process", label: "Our Approach" },
];

type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  brief: string;
  approach: string;
  deliverables: readonly string[];
  status:
    | "Concept"
    | "Client project"
    | "Engineering experience"
    | "In development";
};

export const projects: readonly Project[] = [
  {
    id: "intelligent-driving-automation",
    title: "Intelligent Driving Test Automation",
    category: "GovTech · Enterprise Automation · IoT",
    summary:
      "A centralized digital platform for automating driving assessments, applicant management, test operations, and regulatory workflows.",
    brief:
      "Large-scale driving assessment operations require reliable coordination between applicants, testing infrastructure, government systems, and operational teams. Manual dependencies introduce delays, inconsistencies, and operational complexity.",
    approach:
      "Build an integrated, role-based platform connecting applicant registration, automated driving assessments, RFID-enabled workflows, result processing, government API integrations, and centralized reporting.",
    deliverables: [
      "Automated driving assessment workflows",
      "Applicant and appointment management",
      "RFID-enabled test operations",
      "Multi-location administration",
      "Government API integrations",
      "Automated result processing",
      "Operational dashboards",
      "Audit trails and access control",
    ],
    status: "Engineering experience",
  },

  {
    id: "vehicle-assessment",
    title: "Intelligent Vehicle Assessment System",
    category: "Automotive · Industrial Automation",
    summary:
      "Software-driven vehicle assessment workflows designed to connect physical testing infrastructure with digital evaluation systems.",
    brief:
      "Vehicle testing environments require dependable communication between field equipment, assessment applications, and centralized management systems.",
    approach:
      "Integrate vehicle assessment software with operational workflows, structured test parameters, automated result evaluation, and centralized monitoring.",
    deliverables: [
      "Vehicle testing software integration",
      "Automated assessment workflows",
      "Test parameter configuration",
      "Result evaluation systems",
      "Field infrastructure deployment",
      "Operational monitoring",
    ],
    status: "Engineering experience",
  },

  {
    id: "conversation-intelligence",
    title: "AI Conversation Intelligence Platform",
    category: "Artificial Intelligence · Speech Analytics · SaaS",
    summary:
      "An AI-powered analytics platform that transforms customer conversations into structured insights, quality assessments, and actionable business intelligence.",
    brief:
      "Organizations generate large volumes of customer conversations but struggle to manually evaluate service quality, identify recurring issues, and understand customer intent.",
    approach:
      "Combine speech-to-text processing, large language models, configurable evaluation parameters, and analytical dashboards to automate conversation analysis.",
    deliverables: [
      "Multilingual speech transcription",
      "AI-powered conversation analysis",
      "Automated quality assessments",
      "Agent and team performance analytics",
      "Customer sentiment analysis",
      "Voice of Customer reporting",
      "Custom evaluation parameters",
      "Business intelligence dashboards",
    ],
    status: "Engineering experience",
  },

  {
    id: "voice-ai",
    title: "Conversational Voice AI",
    category: "Generative AI · Voice Automation",
    summary:
      "Intelligent voice automation solutions designed to handle customer interactions and structured business workflows.",
    brief:
      "Customer-facing businesses need scalable communication systems that can understand spoken language, collect information, and support repetitive interactions.",
    approach:
      "Connect speech recognition, conversational intelligence, text-to-speech services, and business APIs to create responsive voice-driven experiences.",
    deliverables: [
      "Conversational AI workflows",
      "Speech-to-text integrations",
      "Text-to-speech integrations",
      "Multilingual interactions",
      "Structured information collection",
      "Business API integrations",
      "Conversation monitoring",
    ],
    status: "Engineering experience",
  },

  {
    id: "workflow-automation",
    title: "Intelligent Workflow Automation",
    category: "Enterprise Automation · API Integration",
    summary:
      "Connected automation systems that simplify repetitive business operations and eliminate unnecessary manual dependencies.",
    brief:
      "Businesses frequently rely on disconnected applications, manual approvals, repetitive data entry, and fragmented operational processes.",
    approach:
      "Develop configurable workflows, background processing systems, event-driven integrations, and automated task execution to connect business applications.",
    deliverables: [
      "Business process automation",
      "Event-driven workflows",
      "Background job processing",
      "Automated task scheduling",
      "Third-party integrations",
      "Retry and failure management",
      "Workflow monitoring",
    ],
    status: "Engineering experience",
  },

  {
    id: "meeting-intelligence",
    title: "AI Meeting Intelligence",
    category: "Artificial Intelligence · Productivity · SaaS",
    summary:
      "An intelligent meeting assistant designed to convert conversations into searchable transcripts, summaries, and actionable outcomes.",
    brief:
      "Important decisions and responsibilities are often lost across meetings, recordings, and manually maintained notes.",
    approach:
      "Develop a modular platform combining transcription, AI processing, asynchronous workers, structured storage, and a centralized meeting workspace.",
    deliverables: [
      "Meeting transcription",
      "AI-generated summaries",
      "Action item extraction",
      "Searchable meeting history",
      "Asynchronous processing",
      "Centralized meeting workspace",
      "Containerized service architecture",
    ],
    status: "In development",
  },

  {
    id: "human-resource-platform",
    title: "Modern Workforce Management",
    category: "HRTech · Multi-tenant SaaS",
    summary:
      "A modular human resource management platform designed to centralize employee operations and simplify organizational workflows.",
    brief:
      "Growing organizations need a unified system for managing employees, recruitment, attendance, leave, and internal administration.",
    approach:
      "Design a scalable, multi-tenant SaaS foundation with modular services, organization-level data isolation, role-based permissions, and extensible business workflows.",
    deliverables: [
      "Multi-tenant SaaS architecture",
      "Employee management",
      "Recruitment workflows",
      "Attendance and leave management",
      "Organization administration",
      "Role-based access control",
      "Extensible HR modules",
    ],
    status: "In development",
  },

  {
    id: "communication-infrastructure",
    title: "Unified Email Infrastructure",
    category: "Microservices · Communication · Developer Tools",
    summary:
      "A centralized email delivery service designed to support multiple applications through a unified communication interface.",
    brief:
      "Managing email delivery independently across multiple applications creates duplicated infrastructure, inconsistent configurations, and maintenance overhead.",
    approach:
      "Develop an application-aware email microservice with centralized SMTP configurations, secure API authentication, and reusable communication services.",
    deliverables: [
      "Centralized email APIs",
      "Multi-application support",
      "SMTP integrations",
      "Application-level authentication",
      "Reusable email services",
      "Modular microservice architecture",
    ],
    status: "In development",
  },

  {
    id: "enterprise-data-platform",
    title: "Enterprise Data & Reporting Infrastructure",
    category: "Data Engineering · Business Intelligence",
    summary:
      "A distributed data architecture designed to separate operational workloads from analytical reporting while maintaining data consistency.",
    brief:
      "High-volume transactional systems can experience performance degradation when operational databases also serve complex analytical and reporting workloads.",
    approach:
      "Implement dedicated reporting databases, incremental synchronization, historical data migration, data validation, and optimized reporting queries.",
    deliverables: [
      "Primary and reporting database architecture",
      "Incremental data synchronization",
      "Historical data migration",
      "Data consistency validation",
      "Centralized reporting infrastructure",
      "Database performance optimization",
      "Location-specific business analytics",
    ],
    status: "Engineering experience",
  },

  {
    id: "cloud-infrastructure",
    title: "Production Cloud & Infrastructure Engineering",
    category: "Cloud Computing · DevOps · Infrastructure",
    summary:
      "Reliable application infrastructure designed for scalable deployments, operational stability, security, and maintainability.",
    brief:
      "Production applications require more than functional code. They need dependable deployment pipelines, secure infrastructure, resource optimization, and operational visibility.",
    approach:
      "Design and maintain Linux-based environments using containerization, reverse proxies, process management, automated deployments, database administration, and infrastructure monitoring.",
    deliverables: [
      "Cloud and on-premises deployments",
      "Docker-based infrastructure",
      "CI/CD pipelines",
      "Reverse proxy and SSL configuration",
      "Application clustering",
      "Database administration",
      "Infrastructure security hardening",
      "Resource and cost optimization",
      "Production troubleshooting",
    ],
    status: "Engineering experience",
  },

  {
    id: "api-integration-platform",
    title: "Enterprise API & Integration Systems",
    category: "Backend Engineering · System Integration",
    summary:
      "Secure and resilient integrations connecting independent applications, external platforms, and enterprise services.",
    brief:
      "Organizations depend on multiple systems that must exchange information reliably, even when external services experience downtime or inconsistent responses.",
    approach:
      "Build structured API layers, authenticated integrations, asynchronous queues, controlled retries, failure recovery, and transaction monitoring.",
    deliverables: [
      "REST API development",
      "Third-party API integrations",
      "Government system integrations",
      "Authentication and authorization",
      "Queue-based processing",
      "Automated retry mechanisms",
      "Transaction and audit logging",
      "API performance optimization",
    ],
    status: "Engineering experience",
  },

  {
    id: "ai-service-monitoring",
    title: "AI Service & Usage Monitoring",
    category: "Developer Tools · AI Infrastructure",
    summary:
      "Centralized monitoring utilities designed to improve visibility into external AI service availability and operational dependencies.",
    brief:
      "Applications relying on external AI providers need early visibility into service failures, exhausted credits, and processing interruptions.",
    approach:
      "Develop provider-specific monitoring integrations, scheduled health checks, operational alerts, and centralized service status endpoints.",
    deliverables: [
      "AI provider integrations",
      "Service availability monitoring",
      "Usage and credit monitoring",
      "Automated operational alerts",
      "Centralized status APIs",
      "Failure detection workflows",
    ],
    status: "In development",
  },
];

export const services = [
  {
    title: "Custom Software Development",
    description:
      "Build reliable, scalable software tailored to your business requirements, operational challenges, and long-term growth.",
    examples:
      "Enterprise applications, management systems, internal tools, and custom business platforms",
  },
  {
    title: "Artificial Intelligence & Generative AI",
    description:
      "Integrate practical AI capabilities into your business to automate complex tasks, uncover insights, and improve decision-making.",
    examples:
      "LLM integrations, AI assistants, intelligent document processing, RAG systems, and AI analytics",
  },
  {
    title: "Conversational AI & Voice Solutions",
    description:
      "Transform customer communication through intelligent voice systems, automated conversation analysis, and multilingual experiences.",
    examples:
      "Voice assistants, speech analytics, call quality automation, transcription, and customer intelligence",
  },
  {
    title: "SaaS Product Engineering",
    description:
      "Turn product ideas into scalable, maintainable SaaS platforms with architecture designed for continuous evolution.",
    examples:
      "Multi-tenant applications, MVP development, customer portals, subscription-ready platforms, and product modernization",
  },
  {
    title: "Web Application Development",
    description:
      "Create responsive, intuitive, and high-performance web applications that connect users with powerful business functionality.",
    examples:
      "Business websites, administrative dashboards, customer portals, e-commerce, and progressive web applications",
  },
  {
    title: "Enterprise & Industrial Automation",
    description:
      "Connect software, operational infrastructure, and business workflows to reduce manual intervention and improve process reliability.",
    examples:
      "Automated assessment systems, RFID integrations, operational platforms, and industrial software",
  },
  {
    title: "Business Process Automation",
    description:
      "Replace repetitive manual operations with intelligent workflows, connected applications, and automated background processes.",
    examples:
      "Approval workflows, scheduled tasks, notification systems, automated reporting, and data processing",
  },
  {
    title: "Backend & API Engineering",
    description:
      "Develop secure and resilient backend systems capable of supporting complex business logic, integrations, and growing application workloads.",
    examples:
      "REST APIs, microservices, authentication systems, event-driven architecture, and third-party integrations",
  },
  {
    title: "Cloud & DevOps Engineering",
    description:
      "Build dependable infrastructure that simplifies deployments, improves application reliability, and supports sustainable growth.",
    examples:
      "Docker, CI/CD, cloud deployments, Linux administration, reverse proxies, and application scaling",
  },
  {
    title: "Data Engineering & Database Solutions",
    description:
      "Design and optimize data infrastructure to support transactional operations, analytics, reporting, and reliable information exchange.",
    examples:
      "Database architecture, migration, replication, synchronization, query optimization, and reporting systems",
  },
  {
    title: "System Architecture & Technical Consulting",
    description:
      "Make informed technology decisions through practical architecture planning, technical assessments, and engineering guidance.",
    examples:
      "System design, technology selection, scalability planning, code reviews, and infrastructure assessments",
  },
  {
    title: "Application Modernization & Maintenance",
    description:
      "Improve existing software without unnecessarily disrupting business operations, through targeted modernization and continuous engineering support.",
    examples:
      "Legacy system upgrades, performance optimization, production troubleshooting, and security remediation",
  },
];

export const industries = [
  {
    title: "Government & Public Sector",
    description:
      "Digital governance, regulatory workflows, citizen-facing platforms, automated assessments, and centralized administration.",
  },
  {
    title: "Automotive & Mobility",
    description:
      "Vehicle assessment software, driving automation, RFID-enabled workflows, and connected operational systems.",
  },
  {
    title: "Startups & SaaS",
    description:
      "Product architecture, MVP engineering, multi-tenant platforms, and scalable technology foundations.",
  },
  {
    title: "Customer Experience & Contact Centers",
    description:
      "Conversation intelligence, automated quality monitoring, voice analytics, and AI-powered customer engagement.",
  },
  {
    title: "Education & EdTech",
    description:
      "Digital education platforms, customer interaction analytics, administrative workflows, and communication automation.",
  },
  {
    title: "Human Resources & Workforce Management",
    description:
      "Employee management, recruitment platforms, attendance systems, and organizational process automation.",
  },
  {
    title: "Retail & E-commerce",
    description:
      "Digital storefronts, inventory integrations, customer portals, and automated business operations.",
  },
  {
    title: "Manufacturing & Industrial Operations",
    description:
      "Operational dashboards, connected assessment systems, process automation, and infrastructure integration.",
  },
  {
    title: "Financial & Professional Services",
    description:
      "Secure business applications, document workflows, reporting platforms, and API-driven integrations.",
  },
  {
    title: "Technology & IT Services",
    description:
      "Cloud infrastructure, developer platforms, microservices, deployment automation, and system modernization.",
  },
];

export const process = [
  {
    title: "Discovery & Business Understanding",
    description:
      "Understand your business objectives, existing systems, operational challenges, target users, and technical requirements before defining the solution.",
  },
  {
    title: "Strategy & System Architecture",
    description:
      "Define the technology stack, application architecture, data models, integration requirements, security considerations, and delivery roadmap.",
  },
  {
    title: "Experience & Solution Design",
    description:
      "Translate business requirements into intuitive user experiences, structured workflows, and practical application designs.",
  },
  {
    title: "Engineering & Development",
    description:
      "Build the solution through modular development, iterative delivery, reusable components, and maintainable engineering practices.",
  },
  {
    title: "Testing & Quality Assurance",
    description:
      "Validate functionality, integrations, performance, security, and real-world business scenarios before production deployment.",
  },
  {
    title: "Deployment & Infrastructure",
    description:
      "Deploy the application into a suitable production environment with secure configurations, monitoring, and reliable operational processes.",
  },
  {
    title: "Continuous Improvement & Support",
    description:
      "Support the evolving needs of your business through performance improvements, feature enhancements, maintenance, and technical guidance.",
  },
];
