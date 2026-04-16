export interface Metric {
  value: string;
  label: string;
}

export interface ProjectExtra {
  slug: string;
  accent: string;
  company: string;
  companyUrl: string;
  period: string;
  role: string;
  challenge: string;
  solution: string;
  images: { src: string; alt: string }[];
  metrics: Metric[];
  tags: string[];
  titleEs: string;
  titleEn: string;
  categoryEs: string;
  categoryEn: string;
}

export const projects: ProjectExtra[] = [
  {
    slug: 'kueski-ai-support',
    accent: '#7C3AED',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Software Engineer',
    challenge:
      'Kueski\'s support team handled 50K+ monthly tickets manually. 70% were repetitive loan eligibility and payment queries — burning analyst time and stalling customer decisions.',
    solution:
      'Built a NestJS microservice exposing the AI triage layer via gRPC to the main platform. Integrated GPT-4 Turbo + RAG with Pinecone vector search for real-time policy retrieval. Used Redis to cache frequent query embeddings and FastAPI as a lightweight inference proxy, cutting API round-trips by 60%. Kafka topics fan out resolved tickets to downstream analytics pipelines.',
    images: [
      { src: '/images/kueski-app-home.webp', alt: 'Kueski app home screen' },
      { src: '/images/kueski-loan.webp', alt: 'Kueski personal loan flow' },
      { src: '/images/kueski-pay.webp', alt: 'KueskiPay B2B merchant portal' },
    ],
    metrics: [
      { value: '40%', label: 'Ticket volume reduced' },
      { value: '78%', label: 'Faster first response' },
      { value: '~$200K', label: 'Annual cost savings' },
    ],
    tags: ['NestJS', 'FastAPI', 'OpenAI GPT-4', 'RAG', 'Redis', 'Kafka', 'gRPC', 'Docker'],
    titleEs: 'Sistema de Soporte con IA',
    titleEn: 'AI Customer Support System',
    categoryEs: 'IA / FinTech',
    categoryEn: 'AI / FinTech',
  },
  {
    slug: 'kueski-dashboard',
    accent: '#059669',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Software Engineer',
    challenge:
      'Financial analysts were approving loans using dashboards refreshed every 24–48 hours. Stale data caused mis-pricing, delayed approvals, and compliance risk during volatile market periods.',
    solution:
      'Designed an event-driven data pipeline: Kafka producers publish loan events from the core banking service; a NestJS consumer aggregates and writes to Redis time-series. The frontend subscribes via WebSocket gateway for sub-second updates. Replaced static charts with interactive Recharts panels with drill-down to individual loan cohorts, all backed by a PostgreSQL read replica for historical queries.',
    images: [
      { src: '/images/project-financial-dashboard.webp', alt: 'KueskiPay merchant dashboard' },
      { src: '/images/kueski-app-home.webp', alt: 'Kueski analytics overview' },
      { src: '/images/kueski-loan.webp', alt: 'Kueski loan flow UI' },
    ],
    metrics: [
      { value: '35%', label: 'Page load improvement' },
      { value: '<1s', label: 'Data refresh latency' },
      { value: '30%', label: 'Analyst productivity gain' },
    ],
    tags: ['NestJS', 'Kafka', 'Redis', 'WebSockets', 'PostgreSQL', 'React Query', 'TypeScript', 'Docker'],
    titleEs: 'Dashboard Financiero en Tiempo Real',
    titleEn: 'Real-Time Financial Dashboard',
    categoryEs: 'FinTech / Backend',
    categoryEn: 'FinTech / Backend',
  },
  {
    slug: 'retool-platform',
    accent: '#D97706',
    company: 'Retool',
    companyUrl: 'https://retool.com',
    period: 'Apr 2021 – Jul 2024',
    role: 'Senior Backend Engineer',
    challenge:
      'Retool\'s internal tooling backends were a patchwork of microservices with inconsistent APIs, duplicated auth middleware, and no shared component contracts — causing P0 incidents every sprint and slowing every new feature by 3–4 weeks.',
    solution:
      'Migrated hot-path query services from Node.js to Go (Gin) for 3× throughput on CPU-bound workloads. Introduced Kafka as the event backbone for async job dispatch, replacing brittle direct service calls. Built an Elasticsearch index over the query audit log enabling full-text search and real-time analytics. Unified OAuth2/OIDC authentication across all services via a shared Passport.js middleware deployed as a Kubernetes sidecar.',
    images: [
      { src: '/images/project-tooling-platform.jpg', alt: 'Retool builder interface' },
      { src: '/images/retool-multimodal-01.svg', alt: 'Retool multimodal AI builder' },
      { src: '/images/retool-multimodal-02.svg', alt: 'Retool workflow automation' },
      { src: '/images/retool-multimodal-03.svg', alt: 'Retool app deployment' },
    ],
    metrics: [
      { value: '25%', label: 'API latency reduction' },
      { value: '3×', label: 'Throughput improvement' },
      { value: '20%', label: 'Fewer production incidents' },
    ],
    tags: ['Node.js', 'Go', 'Kafka', 'Elasticsearch', 'OAuth2', 'Kubernetes', 'GraphQL', 'Docker'],
    titleEs: 'Plataforma de Herramientas Internas',
    titleEn: 'Internal Tooling Platform',
    categoryEs: 'Backend / Infraestructura',
    categoryEn: 'Backend / Infrastructure',
  },
  {
    slug: 'factorial-hr',
    accent: '#DB2777',
    company: 'Factorial',
    companyUrl: 'https://factorialhr.com',
    period: 'Jan 2019 – Mar 2021',
    role: 'Full Stack Engineer',
    challenge:
      'Factorial\'s HR modules were built on a mix of legacy Rails views and ad-hoc React components with no shared state strategy — leading to stale UI after mutations, inconsistent loading states, and frustrated HR managers abandoning workflows midway.',
    solution:
      'Rebuilt the scheduling, attendance, and employee profile backend as a Django + DRF REST API with a clean PostgreSQL schema. Implemented OAuth2 authentication with PKCE flow and per-tenant permission scopes. On the frontend, replaced legacy state with React Query for server-state synchronisation. Built a shared component library in Storybook cutting new-feature delivery time significantly across teams.',
    images: [
      { src: '/images/project-hr-platform.webp', alt: 'Factorial managers dashboard' },
      { src: '/images/factorial-hr-core.webp', alt: 'Factorial HR core module' },
      { src: '/images/factorial-scheduling.png', alt: 'Factorial auto scheduling' },
      { src: '/images/factorial-automation.png', alt: 'Factorial admin automation' },
    ],
    metrics: [
      { value: '25%', label: 'User engagement lift' },
      { value: '40%', label: 'Less UI inconsistency' },
      { value: '3×', label: 'Faster feature delivery' },
    ],
    tags: ['Django', 'DRF', 'OAuth2', 'PostgreSQL', 'React', 'React Query', 'Storybook', 'Docker'],
    titleEs: 'Plataforma HR Escalable',
    titleEn: 'Scalable HR Platform',
    categoryEs: 'HR / Full Stack',
    categoryEn: 'HR / Full Stack',
  },
  {
    slug: 'holded-accounting',
    accent: '#0891B2',
    company: 'Holded',
    companyUrl: 'https://holded.com',
    period: 'Jul 2016 – Dec 2018',
    role: 'Junior Software Engineer',
    challenge:
      'Holded was migrating a 50K-line AngularJS accounting platform to a modern React frontend while maintaining daily releases. The codebase had no component library, inconsistent styling conventions, and zero E2E test coverage — making every refactor a regression risk.',
    solution:
      'Built the invoicing, financial control, and inventory modules on the new React + TypeScript architecture from scratch. Integrated REST API data flows with live transaction feeds and real-time account balances. Introduced a shared Storybook component library to enforce consistency, and wrote Jest + React Testing Library unit tests achieving 80% coverage across new modules.',
    images: [
      { src: '/images/holded-hero.webp', alt: 'Holded business management hero' },
      { src: '/images/holded-home1.png', alt: 'Holded invoicing module' },
      { src: '/images/holded-home2.png', alt: 'Holded financial control' },
      { src: '/images/holded-home3.webp', alt: 'Holded team & payroll module' },
    ],
    metrics: [
      { value: '60%', label: 'UI inconsistencies fixed' },
      { value: '0→80%', label: 'Test coverage gain' },
      { value: '4mo', label: 'Migration timeline' },
    ],
    tags: ['React', 'TypeScript', 'REST API', 'PostgreSQL', 'Jest', 'Storybook', 'Docker', 'CSS3'],
    titleEs: 'Módulos de Contabilidad',
    titleEn: 'Accounting Modules',
    categoryEs: 'FinTech / Full Stack',
    categoryEn: 'FinTech / Full Stack',
  },
  {
    slug: 'kueski-copilot',
    accent: '#7C3AED',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Software Engineer',
    challenge:
      'Internal analysts were spending 35% of their workday on repetitive data look-ups — pulling loan cohort data, running the same SQL queries, and copy-pasting numbers into slides for stakeholder reports.',
    solution:
      'Designed and shipped an intelligent analyst copilot backed by a FastAPI service that translates natural-language queries into parameterised SQL via OpenAI function calling. Results stream back through a NestJS WebSocket gateway to the React dashboard. Redis caches repeated query results. The entire service is containerised with Docker and deployed on Kubernetes with horizontal autoscaling to handle peak analyst load.',
    images: [
      { src: '/images/project-ai-copilot.webp', alt: 'Kueski AI copilot interface' },
      { src: '/images/project-financial-dashboard.webp', alt: 'Kueski analytics dashboard' },
      { src: '/images/kueski-pay.webp', alt: 'KueskiPay merchant analytics' },
    ],
    metrics: [
      { value: '~30%', label: 'Analyst time saved' },
      { value: '10×', label: 'Faster data retrieval' },
      { value: '100%', label: 'Adoption within 2 weeks' },
    ],
    tags: ['FastAPI', 'NestJS', 'OpenAI', 'Redis', 'PostgreSQL', 'WebSockets', 'Docker', 'Kubernetes'],
    titleEs: 'Copiloto de Datos con IA',
    titleEn: 'AI-Powered Data Copilot',
    categoryEs: 'IA / Backend',
    categoryEn: 'AI / Backend',
  },
];
