import { profile } from "./profile";

export type Language = "en" | "pt";

export const languageLabels: Record<Language, string> = {
  en: "EN",
  pt: "PT",
};

export const content = {
  en: {
    profile,
    seo: {
      title: "Alexsander Moura | Backend Software Engineer",
      description:
        "Alexsander Moura is a backend software engineer focused on architecture, reliability, cloud infrastructure and real-world delivery.",
    },
    socialLabels: {
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Email",
    },
    hero: {
      name: profile.name,
      title: "Backend Software Engineer",
      positioning: "Architecture, Reliability & Cloud Infrastructure",
      headline: "I build reliable backend systems for real-world business problems.",
      subheadline:
        "Backend Software Engineer focused on architecture, reliability and cloud infrastructure. I help teams design, evolve and stabilize backend systems with maintainability, performance and operational confidence.",
      ctas: {
        caseStudies: "View Technical Case Studies",
        resume: "Download Resume",
        contact: "Contact Me",
      },
      panelTitle: "Engineering Focus",
      activeLabel: "active",
      keywords: [
        "Backend Architecture",
        "Multi-Tenant SaaS",
        "PostgreSQL",
        "Cloud Infrastructure",
        "Reliability",
        "Production Debugging",
      ],
      proofPoints: [
        "5+ years in software engineering",
        "10+ years across technology, operations and support",
        "421+ backend endpoints delivered",
        "48-module corporate backend ecosystem",
        "36% reduction in backend development effort through boilerplate standardization",
        "30% reduction in deployment time through CI/CD improvements",
      ],
    },
    positioning: {
      eyebrow: "Technical Positioning",
      title: "Engineering backend systems beyond CRUD.",
      description:
        "My work sits at the intersection of backend engineering, software architecture and infrastructure. I focus on designing maintainable systems, improving performance, reducing operational risk and helping teams move from fragile implementations to reliable software delivery.",
      cards: [
        {
          title: "Backend Architecture",
          description:
            "Designing APIs, domain boundaries, service layers, clean architecture and scalable backend foundations.",
        },
        {
          title: "Reliability & Operations",
          description:
            "Improving health checks, logs, deployment flows, runtime stability and production debugging practices.",
        },
        {
          title: "Technical Leadership",
          description:
            "Creating architecture documentation, acceptance gates, engineering processes and clear technical decision-making.",
        },
      ],
    },
    expertise: {
      eyebrow: "Areas of Expertise",
      title: "Backend work shaped by architecture, data and production behavior.",
      areas: [
        {
          title: "Backend Engineering",
          items: ["REST APIs", "Node.js", "TypeScript", "Deno", "Fastify / Oak", "Background jobs"],
        },
        {
          title: "Architecture & Scalability",
          items: [
            "Clean Architecture",
            "Multi-tenant SaaS",
            "RBAC",
            "Event-driven patterns",
            "System decomposition",
            "Technical debt reduction",
          ],
        },
        {
          title: "Databases",
          items: ["PostgreSQL", "MySQL", "Redis", "Indexing", "Query optimization", "Data isolation"],
        },
        {
          title: "Cloud & Infrastructure",
          items: ["Docker", "Docker Compose", "AWS", "GCP", "VPS deployments", "Nginx / reverse proxy"],
        },
        {
          title: "Delivery & Quality",
          items: ["CI/CD", "UAT gates", "Smoke tests", "Acceptance criteria", "Observability", "Structured logging"],
        },
        {
          title: "AI-Assisted Engineering",
          items: [
            "Context engineering",
            "Prompt engineering",
            "AI coding workflows",
            "CI guardrails",
            "Architecture constraints",
            "Agentic development validation",
          ],
        },
      ],
    },
    caseStudies: {
      eyebrow: "Selected Technical Case Studies",
      title: "Evidence of architecture, reliability and operational judgment.",
      description:
        "These case studies are framed around engineering decisions, production constraints and the kind of technical risk that matters in real systems.",
      labels: {
        case: "Case",
        context: "Context",
        highlights: "Technical highlights",
        demonstrates: "What this demonstrates",
        read: "Read case study",
      },
      items: [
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
      ],
    },
    howIWork: {
      eyebrow: "How I Work",
      title: "How I approach engineering problems",
      steps: [
        {
          title: "Understand the business context",
          description:
            "Before designing solutions, I clarify the business problem, operational constraints and technical risks.",
        },
        {
          title: "Design before implementation",
          description:
            "I define architecture decisions, trade-offs, invariants and boundaries before writing production code.",
        },
        {
          title: "Build with operational reality in mind",
          description:
            "I consider deployment, logs, database behavior, performance, rollback and maintainability from the beginning.",
        },
        {
          title: "Validate with tests and acceptance gates",
          description:
            "I use smoke tests, CI gates, UAT criteria and explicit validation steps to reduce delivery risk.",
        },
        {
          title: "Improve systems incrementally",
          description:
            "I work with existing systems pragmatically, reducing technical debt without unnecessary rewrites.",
        },
      ],
    },
    techStack: {
      eyebrow: "Technical Stack",
      title: "Tools selected for delivery, maintainability and operational clarity.",
      groups: [
        {
          group: "Languages & Runtime",
          items: ["TypeScript", "JavaScript", "Node.js", "Deno", "PHP", "Java", "Go"],
        },
        {
          group: "Backend",
          items: ["Fastify", "Oak", "REST APIs", "Clean Architecture", "Background jobs", "Queue-based workflows"],
        },
        {
          group: "Databases",
          items: ["PostgreSQL", "MySQL", "Redis", "Indexing", "Query optimization", "Data modeling"],
        },
        {
          group: "Infrastructure",
          items: ["Docker", "Docker Compose", "AWS", "GCP", "VPS", "Coolify", "Nginx", "CI/CD"],
        },
        {
          group: "Architecture",
          items: ["Multi-tenancy", "RBAC", "Event-driven patterns", "Observability", "Health checks", "UAT gates"],
        },
        {
          group: "Frontend",
          items: ["React", "Next.js", "Tailwind CSS", "TanStack Query"],
        },
      ],
    },
    writing: {
      eyebrow: "Technical Writing",
      title: "Articles for engineers who care about systems after deployment.",
      articles: [
        {
          title: "How I think about multi-tenant SaaS architecture",
          summary:
            "Tenant boundaries, permissions, database constraints and the operational discipline required before scale arrives.",
          tag: "SaaS Architecture",
          status: "Draft",
        },
        {
          title: "Why backend maturity is more than writing APIs",
          summary:
            "A practical view of backend engineering through data modeling, deployment, observability and business risk.",
          tag: "Backend Engineering",
          status: "Coming soon",
        },
        {
          title: "Lessons from debugging production infrastructure",
          summary:
            "What performance incidents, deployment logs and runtime constraints teach about system design.",
          tag: "Reliability",
          status: "Coming soon",
        },
        {
          title: "Using AI agents without destroying your codebase",
          summary:
            "How context, architecture rules and CI gates keep AI-assisted delivery aligned with maintainable software.",
          tag: "AI Governance",
          status: "Draft",
        },
        {
          title: "Clean Architecture in real-world backend systems",
          summary:
            "How to keep boundaries useful when deadlines, legacy behavior and production pressure are real.",
          tag: "Architecture",
          status: "Coming soon",
        },
        {
          title: "Database isolation strategies for SaaS products",
          summary:
            "Comparing tenant columns, composite keys, schemas, RLS and the tests that prove isolation works.",
          tag: "Databases",
          status: "Coming soon",
        },
        {
          title:
            "From support technician to software engineer: why production experience matters",
          summary:
            "How support, implementation and operations shape better engineering decisions later in the codebase.",
          tag: "Career",
          status: "Draft",
        },
      ],
    },
    career: {
      eyebrow: "Career Background",
      title: "A technical journey shaped by real production problems",
      description:
        "My background combines software engineering, infrastructure, database operations, support, implementation and technical leadership. This gives me a practical understanding of how software behaves beyond the codebase: in production, with users, constraints, incidents and business pressure.",
      timeline: [
        {
          period: "Hospital Systems Implementation & Support",
          title: "Production adoption and critical workflow support",
          items: [
            "System configuration",
            "User training",
            "Production adoption",
            "Operational workflows",
            "Stakeholder communication",
          ],
        },
        {
          period: "IT Management & Operations",
          title: "Infrastructure, continuity and operational decision support",
          items: [
            "Team coordination",
            "Infrastructure support",
            "Decision support",
            "Process improvement",
            "Technology operations",
          ],
        },
        {
          period: "Software Engineering & Architecture",
          title: "Backend systems, database design and delivery ownership",
          items: [
            "Backend systems",
            "Database design",
            "Cloud deployment",
            "Clean Architecture",
            "Technical leadership",
          ],
        },
        {
          period: "Current Positioning",
          title: "Architecture, reliability and AI-assisted engineering workflows",
          items: [
            "Backend Engineering",
            "Architecture",
            "Reliability",
            "Cloud Infrastructure",
            "AI-assisted engineering workflows",
          ],
        },
      ],
    },
    finalCta: {
      eyebrow: "Contact",
      title:
        "Looking for a backend engineer who can handle architecture, infrastructure and delivery?",
      description:
        "I'm interested in backend engineering roles, architecture-heavy projects and technical challenges involving reliability, scalability, databases and cloud infrastructure.",
      ctas: {
        contact: "Contact Me",
        resume: "Download Resume",
        linkedin: "View LinkedIn",
        github: "View GitHub",
      },
    },
    footer: {
      text: "Alexsander Moura - Backend Software Engineer",
    },
  },
  pt: {
    profile,
    seo: {
      title: "Alexsander Moura | Backend Software Engineer",
      description:
        "Alexsander Moura é um engenheiro de software backend focado em arquitetura, confiabilidade, infraestrutura cloud e entrega em sistemas reais.",
    },
    socialLabels: {
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Email",
    },
    hero: {
      name: profile.name,
      title: "Backend Software Engineer",
      positioning: "Arquitetura, Confiabilidade & Infraestrutura Cloud",
      headline: "Construo sistemas backend confiáveis para problemas reais de negócio.",
      subheadline:
        "Backend Software Engineer focado em arquitetura, confiabilidade e infraestrutura cloud. Ajudo times a projetar, evoluir e estabilizar sistemas backend com manutenibilidade, performance e confiança operacional.",
      ctas: {
        caseStudies: "Ver Estudos de Caso Técnicos",
        resume: "Baixar Currículo",
        contact: "Fale Comigo",
      },
      panelTitle: "Foco de Engenharia",
      activeLabel: "ativo",
      keywords: [
        "Arquitetura Backend",
        "SaaS Multi-Tenant",
        "PostgreSQL",
        "Infraestrutura Cloud",
        "Confiabilidade",
        "Debugging em Produção",
      ],
      proofPoints: [
        "5+ anos em engenharia de software",
        "10+ anos em tecnologia, operações e suporte",
        "421+ endpoints backend entregues",
        "Ecossistema backend corporativo com 48 módulos",
        "36% de redução no esforço de desenvolvimento com padronização de boilerplate",
        "30% de redução no tempo de deploy com melhorias de CI/CD",
      ],
    },
    positioning: {
      eyebrow: "Posicionamento Técnico",
      title: "Engenharia backend além de CRUD.",
      description:
        "Meu trabalho fica na interseção entre engenharia backend, arquitetura de software e infraestrutura. Foco em projetar sistemas manuteníveis, melhorar performance, reduzir risco operacional e ajudar times a sair de implementações frágeis para entregas de software confiáveis.",
      cards: [
        {
          title: "Arquitetura Backend",
          description:
            "Desenho de APIs, fronteiras de domínio, camadas de serviço, Clean Architecture e fundações backend escaláveis.",
        },
        {
          title: "Confiabilidade & Operações",
          description:
            "Melhoria de health checks, logs, fluxos de deploy, estabilidade em runtime e práticas de debugging em produção.",
        },
        {
          title: "Liderança Técnica",
          description:
            "Criação de documentação de arquitetura, gates de aceite, processos de engenharia e decisões técnicas claras.",
        },
      ],
    },
    expertise: {
      eyebrow: "Áreas de Especialidade",
      title: "Backend orientado por arquitetura, dados e comportamento em produção.",
      areas: [
        {
          title: "Engenharia Backend",
          items: ["APIs REST", "Node.js", "TypeScript", "Deno", "Fastify / Oak", "Jobs em background"],
        },
        {
          title: "Arquitetura & Escalabilidade",
          items: [
            "Clean Architecture",
            "SaaS multi-tenant",
            "RBAC",
            "Padrões event-driven",
            "Decomposição de sistemas",
            "Redução de dívida técnica",
          ],
        },
        {
          title: "Bancos de Dados",
          items: ["PostgreSQL", "MySQL", "Redis", "Indexação", "Otimização de queries", "Isolamento de dados"],
        },
        {
          title: "Cloud & Infraestrutura",
          items: ["Docker", "Docker Compose", "AWS", "GCP", "Deploys em VPS", "Nginx / reverse proxy"],
        },
        {
          title: "Entrega & Qualidade",
          items: ["CI/CD", "Gates de UAT", "Smoke tests", "Critérios de aceite", "Observabilidade", "Logs estruturados"],
        },
        {
          title: "Engenharia Assistida por IA",
          items: [
            "Context engineering",
            "Prompt engineering",
            "Workflows com IA",
            "Guardrails de CI",
            "Restrições de arquitetura",
            "Validação de desenvolvimento agentic",
          ],
        },
      ],
    },
    caseStudies: {
      eyebrow: "Estudos de Caso Técnicos",
      title: "Evidências de arquitetura, confiabilidade e julgamento operacional.",
      description:
        "Estes estudos de caso são estruturados em torno de decisões de engenharia, restrições de produção e riscos técnicos que importam em sistemas reais.",
      labels: {
        case: "Caso",
        context: "Contexto",
        highlights: "Destaques técnicos",
        demonstrates: "O que isso demonstra",
        read: "Ler estudo de caso",
      },
      items: [
        {
          title: "Koinonia - Arquitetura SaaS Multi-Tenant",
          subtitle:
            "Desenho de uma fundação multi-tenant segura para um SaaS de gestão de igrejas.",
          context:
            "Um produto single-tenant precisava evoluir para uma plataforma SaaS aberta, onde igrejas pudessem criar organizações, convidar membros e gerenciar eventos com forte isolamento entre tenants.",
          highlights: [
            "Isolamento por organização",
            "Better Auth Organizations",
            "Contexto de tenant no servidor",
            "TenantMiddleware",
            "Guards de tenant em BaseRepository",
            "RBAC e resolvedor de permissões",
            "Foreign keys compostas",
            "Estratégia futura com PostgreSQL RLS",
            "Invariantes de segurança e testes de isolamento",
          ],
          demonstrates:
            "Arquitetura SaaS, design backend, pensamento de segurança, modelagem de dados e sistemas multi-tenant.",
          tags: ["SaaS", "Multi-tenancy", "RBAC", "PostgreSQL", "Segurança"],
        },
        {
          title:
            "Plataforma Backend Confidencial - Revisão de Arquitetura & Testes de Confiabilidade",
          subtitle:
            "Melhoria de práticas de confiabilidade e validação em uma plataforma backend TypeScript madura.",
          context:
            "Uma plataforma backend privada exigiu revisão arquitetural, validação em runtime, testes de performance e melhorias de confiabilidade. Por confidencialidade, domínio de negócio, nome do cliente e detalhes de implementação foram intencionalmente anonimizados.",
          highlights: [
            "Deno + TypeScript + Oak",
            "PostgreSQL",
            "Clean Architecture",
            "Backend TypeScript de larga escala",
            "Codebase modular de alto volume",
            "Smoke tests em runtime",
            "Agregação de health checks",
            "Gates de aceite em CI",
            "Problemas de build ESM e resolução de aliases",
            "Testes de performance com wrk",
            "Estratégia de buffering com RabbitMQ",
            "Planejamento de logs estruturados e observabilidade",
          ],
          demonstrates:
            "Capacidade de compreender sistemas grandes, reduzir risco técnico, criar gates de validação e melhorar confiabilidade backend.",
          tags: ["Confiabilidade", "Deno", "CI Gates", "Performance", "Observabilidade"],
        },
        {
          title: "Inline - Estabilização de Sistema Legado & Debugging de Infraestrutura",
          subtitle:
            "Diagnóstico de performance, deploy e infraestrutura em um sistema PHP em produção.",
          context:
            "Um sistema em produção enfrentava gargalos de performance, problemas de deploy e restrições de infraestrutura em ambientes AWS e VPS.",
          highlights: [
            "PHP",
            "Nginx",
            "php-fpm",
            "AWS Elastic Beanstalk",
            "RDS MySQL",
            "Migração para VPS",
            "Investigação de Opcache",
            "Tuning de php-fpm",
            "Buffering no Nginx",
            "Logs de deploy",
            "Análise de incidentes de infraestrutura",
            "Comunicação com cliente durante indisponibilidade",
          ],
          demonstrates:
            "Experiência em produção, debugging de legado, maturidade de infraestrutura e tomada de decisão pragmática sob pressão.",
          tags: ["Produção", "PHP", "AWS", "Nginx", "Incidentes"],
        },
        {
          title: "Operações de Banco de Dados - Performance, Recuperação & Produção",
          subtitle:
            "Trabalho com problemas reais de banco envolvendo escala, recuperação e restrições operacionais.",
          context:
            "Operações de banco incluíram queries lentas, índices ausentes, tabelas grandes, limitações de importação/exportação e cenários de recuperação em PostgreSQL.",
          highlights: [
            "PostgreSQL",
            "MySQL",
            "Limitações de RDS",
            "Otimização de tabelas grandes",
            "Estratégia de indexação",
            "Análise de query timeout",
            "Problemas de importação/exportação CSV",
            "Recuperação com WAL",
            "Tentativas de recuperação com Docker",
            "Debugging operacional",
          ],
          demonstrates:
            "Maturidade em banco de dados, debugging em produção, análise de performance e consciência sobre confiabilidade de dados.",
          tags: ["PostgreSQL", "MySQL", "Recuperação", "Índices", "Operações"],
        },
        {
          title: "Governança de Engenharia com IA - Context Engineering & Validação em CI",
          subtitle:
            "Uso de workflows assistidos por IA sem comprometer arquitetura, qualidade ou manutenibilidade.",
          context:
            "Agentes de IA podem acelerar entregas, mas também introduzem riscos como drift arquitetural, lógica de negócio no lugar errado e padrões inconsistentes de implementação.",
          highlights: [
            "Context engineering",
            "Prompt engineering",
            "Desenvolvimento com subagentes",
            "Regras de arquitetura",
            "Gates de validação em CI",
            "Detecção de anti-patterns",
            "Governança de workflows com IA",
            "Documentação técnica",
            "Testes antes da implementação",
          ],
          demonstrates:
            "Pensamento moderno de engenharia, entrega assistida por IA, desenho de processo e governança de qualidade.",
          tags: ["IA", "Governança", "CI", "Arquitetura", "Validação"],
        },
      ],
    },
    howIWork: {
      eyebrow: "Como Trabalho",
      title: "Como abordo problemas de engenharia",
      steps: [
        {
          title: "Entender o contexto de negócio",
          description:
            "Antes de desenhar soluções, eu esclareço o problema de negócio, restrições operacionais e riscos técnicos.",
        },
        {
          title: "Desenhar antes de implementar",
          description:
            "Defino decisões de arquitetura, trade-offs, invariantes e fronteiras antes de escrever código de produção.",
        },
        {
          title: "Construir pensando na operação",
          description:
            "Considero deploy, logs, comportamento do banco, performance, rollback e manutenibilidade desde o início.",
        },
        {
          title: "Validar com testes e gates de aceite",
          description:
            "Uso smoke tests, gates de CI, critérios de UAT e etapas explícitas de validação para reduzir risco de entrega.",
        },
        {
          title: "Evoluir sistemas de forma incremental",
          description:
            "Trabalho com sistemas existentes de forma pragmática, reduzindo dívida técnica sem reescritas desnecessárias.",
        },
      ],
    },
    techStack: {
      eyebrow: "Stack Técnica",
      title: "Ferramentas escolhidas para entrega, manutenção e clareza operacional.",
      groups: [
        {
          group: "Linguagens & Runtime",
          items: ["TypeScript", "JavaScript", "Node.js", "Deno", "PHP", "Java", "Go"],
        },
        {
          group: "Backend",
          items: ["Fastify", "Oak", "APIs REST", "Clean Architecture", "Jobs em background", "Workflows com filas"],
        },
        {
          group: "Bancos de Dados",
          items: ["PostgreSQL", "MySQL", "Redis", "Indexação", "Otimização de queries", "Modelagem de dados"],
        },
        {
          group: "Infraestrutura",
          items: ["Docker", "Docker Compose", "AWS", "GCP", "VPS", "Coolify", "Nginx", "CI/CD"],
        },
        {
          group: "Arquitetura",
          items: ["Multi-tenancy", "RBAC", "Padrões event-driven", "Observabilidade", "Health checks", "Gates de UAT"],
        },
        {
          group: "Frontend",
          items: ["React", "Next.js", "Tailwind CSS", "TanStack Query"],
        },
      ],
    },
    writing: {
      eyebrow: "Escrita Técnica",
      title: "Artigos para engenheiros que se importam com sistemas depois do deploy.",
      articles: [
        {
          title: "Como penso sobre arquitetura SaaS multi-tenant",
          summary:
            "Fronteiras de tenant, permissões, constraints de banco e a disciplina operacional necessária antes da escala chegar.",
          tag: "Arquitetura SaaS",
          status: "Rascunho",
        },
        {
          title: "Por que maturidade backend é mais do que escrever APIs",
          summary:
            "Uma visão prática de engenharia backend por modelagem de dados, deploy, observabilidade e risco de negócio.",
          tag: "Backend",
          status: "Em breve",
        },
        {
          title: "Lições de debugging em infraestrutura de produção",
          summary:
            "O que incidentes de performance, logs de deploy e restrições de runtime ensinam sobre design de sistemas.",
          tag: "Confiabilidade",
          status: "Em breve",
        },
        {
          title: "Usando agentes de IA sem destruir sua codebase",
          summary:
            "Como contexto, regras de arquitetura e gates de CI mantêm a entrega assistida por IA alinhada a software manutenível.",
          tag: "Governança IA",
          status: "Rascunho",
        },
        {
          title: "Clean Architecture em sistemas backend reais",
          summary:
            "Como manter fronteiras úteis quando prazos, legado e pressão de produção são reais.",
          tag: "Arquitetura",
          status: "Em breve",
        },
        {
          title: "Estratégias de isolamento de dados para produtos SaaS",
          summary:
            "Comparando coluna de tenant, chaves compostas, schemas, RLS e os testes que provam isolamento.",
          tag: "Bancos de Dados",
          status: "Em breve",
        },
        {
          title:
            "De técnico de suporte a engenheiro de software: por que experiência em produção importa",
          summary:
            "Como suporte, implantação e operações moldam melhores decisões de engenharia dentro da codebase.",
          tag: "Carreira",
          status: "Rascunho",
        },
      ],
    },
    career: {
      eyebrow: "Trajetória Profissional",
      title: "Uma trajetória técnica moldada por problemas reais de produção",
      description:
        "Minha base combina engenharia de software, infraestrutura, operações de banco de dados, suporte, implantação e liderança técnica. Isso me dá uma compreensão prática de como software se comporta além da codebase: em produção, com usuários, restrições, incidentes e pressão de negócio.",
      timeline: [
        {
          period: "Implantação & Suporte de Sistemas Hospitalares",
          title: "Adoção em produção e suporte a fluxos críticos",
          items: [
            "Configuração de sistemas",
            "Treinamento de usuários",
            "Adoção em produção",
            "Fluxos operacionais",
            "Comunicação com stakeholders",
          ],
        },
        {
          period: "Gestão de TI & Operações",
          title: "Infraestrutura, continuidade e apoio à decisão operacional",
          items: [
            "Coordenação de equipe",
            "Suporte de infraestrutura",
            "Apoio à decisão",
            "Melhoria de processos",
            "Operações de tecnologia",
          ],
        },
        {
          period: "Engenharia de Software & Arquitetura",
          title: "Sistemas backend, design de banco e ownership de entrega",
          items: [
            "Sistemas backend",
            "Design de banco de dados",
            "Deploy em cloud",
            "Clean Architecture",
            "Liderança técnica",
          ],
        },
        {
          period: "Posicionamento Atual",
          title: "Arquitetura, confiabilidade e workflows de engenharia assistida por IA",
          items: [
            "Engenharia Backend",
            "Arquitetura",
            "Confiabilidade",
            "Infraestrutura Cloud",
            "Workflows de engenharia com IA",
          ],
        },
      ],
    },
    finalCta: {
      eyebrow: "Contato",
      title:
        "Procurando um backend engineer que consiga lidar com arquitetura, infraestrutura e entrega?",
      description:
        "Tenho interesse em posições de engenharia backend, projetos com forte peso arquitetural e desafios técnicos envolvendo confiabilidade, escalabilidade, bancos de dados e infraestrutura cloud.",
      ctas: {
        contact: "Fale Comigo",
        resume: "Baixar Currículo",
        linkedin: "Ver LinkedIn",
        github: "Ver GitHub",
      },
    },
    footer: {
      text: "Alexsander Moura - Backend Software Engineer",
    },
  },
} as const;

export type LandingContent = (typeof content)[Language];
