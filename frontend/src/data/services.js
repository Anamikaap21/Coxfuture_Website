export const SERVICES = [
  {
    number: '01',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    icon: 'Code2',
    badge: 'Core Engineering',
    description:
      'Build scalable, tailored software solutions designed around your business processes, workflows and unique requirements.',
    subServices: [
      'Web Applications',
      'API & System Integration',
      'SaaS & Enterprise Software',
    ],
    overview:
      'Off-the-shelf tools rarely match how growing businesses actually operate. CoxFuture architects and engineers bespoke web platforms, multi-tenant SaaS products, and enterprise software tailored to your operational workflows, security policies, and long-term roadmap.',
    deliverables: [
      'System architecture & technical blueprint',
      'Responsive React & modern frontend applications',
      'RESTful / GraphQL APIs & third-party ERP/CRM integrations',
      'Multi-tenant SaaS billing, RBAC & admin dashboards',
      'Automated testing, documentation & 30–90 days post-launch support',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'Python', 'MongoDB', 'PostgreSQL', 'MySQL', 'Docker'],
    engagementNote: 'Available via Fixed Price, Time & Material, or Dedicated Team.',
  },
  {
    number: '02',
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    shortTitle: 'Cloud Solutions',
    icon: 'Cloud',
    badge: 'Popular',
    description:
      'Modernize and scale your infrastructure with secure cloud solutions built for performance, flexibility and long-term growth.',
    subServices: [
      'Cloud Migration & Management',
      'AWS, Azure & Google Cloud',
      'DevOps & CI/CD',
    ],
    overview:
      'We help organizations migrate legacy workloads, containerize services, and automate release pipelines across AWS, Microsoft Azure, and Google Cloud—eliminating deployment bottlenecks while optimizing cloud spend and uptime.',
    deliverables: [
      'Zero-downtime cloud migration strategy & execution',
      'Multi-cloud & hybrid infrastructure on AWS, Azure, and GCP',
      'Automated CI/CD pipelines with GitHub Actions & Docker',
      'Infrastructure-as-Code, auto-scaling & high-availability clusters',
      '24/7 uptime monitoring, logging & automated backup recovery',
    ],
    techStack: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Nginx', 'GitHub Actions', 'Linux'],
    engagementNote: 'Includes infrastructure audit, migration plan, and SLA-backed monitoring.',
  },
  {
    number: '03',
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML',
    icon: 'BrainCircuit',
    badge: 'Intelligent Systems',
    description:
      'Turn AI into practical business value with intelligent solutions that automate workflows, uncover insights and improve decision-making.',
    subServices: [
      'Predictive Analytics',
      'Natural Language Processing',
      'Computer Vision',
    ],
    overview:
      'From intelligent chatbots and document understanding to forecasting models and visual inspection systems, CoxFuture integrates practical AI/ML directly into your products and internal operations.',
    deliverables: [
      'Custom predictive forecasting & anomaly detection models',
      'Natural Language Processing, AI chatbots & semantic search',
      'Computer vision pipelines for classification & verification',
      'Model evaluation, API deployment & real-time inference endpoints',
      'Human-in-the-loop feedback & continuous retraining workflows',
    ],
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI APIs', 'LangChain', 'FastAPI', 'MongoDB', 'PostgreSQL'],
    engagementNote: 'Built with strict data privacy and measurable accuracy benchmarks.',
  },
  {
    number: '04',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    icon: 'Smartphone',
    badge: 'iOS & Android',
    description:
      'Build intuitive mobile apps that deliver seamless experiences, engage customers and support your business goals across iOS and Android.',
    subServices: [
      'Native Development',
      'Cross-Platform Development',
      'UI/UX Design',
    ],
    overview:
      'We design and build high-performing mobile applications for consumer startups and enterprise field teams alike—combining fluid native ergonomics with reliable backend synchronization and offline resilience.',
    deliverables: [
      'Native Android (Kotlin/Java) and iOS (Swift) applications',
      'Cross-platform apps using React Native and Flutter',
      'User research, interactive prototypes & mobile UI/UX design systems',
      'Real-time GPS tracking, push notifications & payment gateways',
      'App Store & Google Play release management & ongoing upgrades',
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Node.js', 'Firebase', 'MongoDB', 'MySQL'],
    engagementNote: 'Proven delivery across travel, e-commerce, wellness, and workforce apps.',
  },
  {
    number: '05',
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    icon: 'ShieldCheck',
    badge: 'Security & Trust',
    description:
      'Protect your business, systems and sensitive data with proactive security solutions designed to identify risks and strengthen your digital infrastructure.',
    subServices: [
      'Security Audits & Assessments',
      'Penetration Testing',
      'Compliance & Risk Management',
    ],
    overview:
      'Security is engineered into every layer of our stack. We conduct deep vulnerability assessments, harden APIs and cloud perimeters, and align applications with industry compliance standards before threats reach production.',
    deliverables: [
      'Comprehensive web, mobile, and API security audits',
      'Manual & automated penetration testing with remediation plans',
      'Firewall hardening, DDoS mitigation & VPN/VLAN isolation',
      'OWASP Top 10 compliance & role-based access governance',
      'Automated patch pipelines & encrypted data-at-rest architecture',
    ],
    techStack: ['OWASP', 'OAuth 2.0', 'JWT', 'TLS/SSL', 'AWS WAF', 'Cloudflare', 'Docker Security', 'SIEM'],
    engagementNote: 'Actionable vulnerability reports with prioritized engineering fixes.',
  },
  {
    number: '06',
    slug: 'data-analytics',
    title: 'Data Analytics',
    shortTitle: 'Data Analytics',
    icon: 'BarChart3',
    badge: 'Decision Intelligence',
    description:
      'Turn complex data into actionable insights that help you make smarter decisions, improve performance and identify new opportunities.',
    subServices: [
      'Business Intelligence',
      'Data Warehousing',
      'Real-time Dashboards',
    ],
    overview:
      'Disconnected spreadsheets slow down leadership decisions. CoxFuture consolidates operational databases, payment feeds, and user telemetry into unified data warehouses and live executive dashboards.',
    deliverables: [
      'Centralized data warehousing & clean ETL/ELT pipelines',
      'Interactive real-time executive & operations dashboards',
      'KPI modeling for revenue, churn, inventory, and operations',
      'Automated scheduled reporting & anomaly alerting',
      'Role-scoped analytics portals embedded in your web apps',
    ],
    techStack: ['Python', 'SQL', 'PostgreSQL', 'MongoDB Aggregation', 'Apache Airflow', 'Power BI', 'React', 'Node.js'],
    engagementNote: 'Designed for clarity, low-latency queries, and reliable governance.',
  },
];

export const FORM_SERVICES = [
  'Custom Software Development',
  'Cloud Solutions',
  'AI & Machine Learning',
  'Mobile App Development',
  'Cybersecurity',
  'Data Analytics',
  'Website Development',
  'AI Chat Bot Development',
  'SEO & Digital Marketing',
];
