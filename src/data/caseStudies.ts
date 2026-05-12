export type CaseStudy = {
  title: string;
  subtitle: string;
  context: string;
  highlights: string[];
  demonstrates: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Koinonia - Multi-Tenant SaaS Architecture",
    subtitle:
      "Designing a secure multi-tenant foundation for a church management SaaS.",
    context:
      "A single-tenant product needed to evolve into an open SaaS platform where churches could create organizations, invite members and manage events with strong tenant isolation.",
    highlights: [
      "Organization-based tenant isolation",
      "Better Auth Organizations",
      "Server-side tenant context",
      "TenantMiddleware",
      "BaseRepository tenant guards",
      "RBAC and permission resolver",
      "Composite foreign keys",
      "Future PostgreSQL RLS strategy",
      "Security invariants and isolation tests",
    ],
    demonstrates:
      "SaaS architecture, backend design, security thinking, data modeling and multi-tenant systems.",
    tags: ["SaaS", "Multi-tenancy", "RBAC", "PostgreSQL", "Security"],
  },
  {
    title:
      "Confidential Backend Platform - Architecture Review & Reliability Testing",
    subtitle:
      "Improving reliability and validation practices in a mature TypeScript backend platform.",
    context:
      "A private backend platform required architectural review, runtime validation, performance testing and reliability improvements. Due to confidentiality, the business domain, client name and implementation details are intentionally anonymized.",
    highlights: [
      "Deno + TypeScript + Oak",
      "PostgreSQL",
      "Clean Architecture",
      "Large-scale TypeScript backend",
      "High-volume modular codebase",
      "Runtime smoke tests",
      "Health check aggregation",
      "CI acceptance gates",
      "ESM build issues and alias resolution",
      "Performance testing with wrk",
      "RabbitMQ buffering strategy",
      "Structured logs and observability planning",
    ],
    demonstrates:
      "Ability to understand large systems, reduce technical risk, create validation gates and improve backend reliability.",
    tags: ["Reliability", "Deno", "CI Gates", "Performance", "Observability"],
  },
  {
    title: "Inline - Legacy System Stabilization & Infrastructure Debugging",
    subtitle:
      "Diagnosing performance, deployment and infrastructure issues in a production PHP system.",
    context:
      "A production system faced performance bottlenecks, deployment issues and infrastructure constraints across AWS and VPS environments.",
    highlights: [
      "PHP",
      "Nginx",
      "php-fpm",
      "AWS Elastic Beanstalk",
      "RDS MySQL",
      "VPS migration",
      "Opcache investigation",
      "php-fpm tuning",
      "Nginx buffering",
      "Deployment logs",
      "Infrastructure incident analysis",
      "Client-facing communication during downtime",
    ],
    demonstrates:
      "Production experience, legacy system debugging, infrastructure maturity and pragmatic decision-making under pressure.",
    tags: ["Production", "PHP", "AWS", "Nginx", "Incident Analysis"],
  },
  {
    title: "Database Operations - Performance, Recovery & Production Issues",
    subtitle:
      "Working with real-world database problems involving scale, recovery and operational constraints.",
    context:
      "Database operations included slow queries, missing indexes, large tables, import/export limitations and PostgreSQL recovery scenarios.",
    highlights: [
      "PostgreSQL",
      "MySQL",
      "RDS limitations",
      "Large table optimization",
      "Indexing strategy",
      "Query timeout analysis",
      "CSV import/export issues",
      "WAL recovery",
      "Docker-based recovery attempts",
      "Operational debugging",
    ],
    demonstrates:
      "Database maturity, production debugging, performance analysis and data reliability awareness.",
    tags: ["PostgreSQL", "MySQL", "Recovery", "Indexes", "Operations"],
  },
  {
    title: "AI Engineering Governance - Context Engineering & CI Validation",
    subtitle:
      "Using AI-assisted workflows without compromising architecture, quality or maintainability.",
    context:
      "AI coding agents can accelerate delivery, but they also introduce risks such as architectural drift, misplaced business logic and inconsistent implementation patterns.",
    highlights: [
      "Context engineering",
      "Prompt engineering",
      "Subagent-driven development",
      "Architecture rules",
      "CI validation gates",
      "Anti-pattern detection",
      "AI workflow governance",
      "Technical documentation",
      "Testing before implementation",
    ],
    demonstrates:
      "Modern engineering thinking, AI-assisted delivery, process design and quality governance.",
    tags: ["AI Workflows", "Governance", "CI", "Architecture", "Validation"],
  },
];
