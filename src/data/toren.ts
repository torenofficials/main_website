export interface CapabilityItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  problemSolved: string;
  features: string[];
  technologies: string[];
  status: string;
  href: string;
  accent: 'brown' | 'olive';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  href: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export const TOREN_BRAND = {
  name: 'TOREN',
  subtitle: 'SOFTWARE PRODUCTS',
  headline: 'BUILDING PRODUCTS. ENGINEERING THE FUTURE.',
  supportingText:
    'TOREN is a software product development company building innovative digital solutions that transform ideas into practical, scalable technology.',
  aboutLead:
    'TOREN is an independent software product company driven by engineering, innovation, and problem-solving.',
  aboutBody:
    'We conceptualize, design, and develop software products that address real-world challenges through modern technology and thoughtful engineering.',
  philosophyTitle: 'BUILT WITH PURPOSE.',
  philosophyBody:
    'We believe great software begins with understanding real problems. Our approach combines engineering discipline, thoughtful design, and continuous innovation to build products that deliver lasting value.',
  email: 'torenofficials@gmail.com',
  location: 'Remote-First • Global Product Engineering',
  availability: 'Building & Partnering on New Products',
};

export const TOREN_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'software-product-dev',
    title: 'Software Product Development',
    shortTitle: 'SOFTWARE PRODUCT DEVELOPMENT',
    description:
      'End-to-end product creation from problem discovery and architecture to production-grade software.',
  },
  {
    id: 'digital-platform-eng',
    title: 'Digital Platform Engineering',
    shortTitle: 'DIGITAL PLATFORM ENGINEERING',
    description:
      'Scalable multi-role platforms engineered for reliability, clean workflows, and long-term evolution.',
  },
  {
    id: 'ai-software-products',
    title: 'AI-Powered Software Products',
    shortTitle: 'AI-POWERED SOFTWARE PRODUCTS',
    description:
      'Intelligent product capabilities, automated reasoning, and structured workflows grounded in real utility.',
  },
  {
    id: 'web-apps-platforms',
    title: 'Web Applications and Platforms',
    shortTitle: 'WEB APPLICATIONS & PLATFORMS',
    description:
      'Fast, responsive, type-safe web applications built with modern frontend and full-stack architecture.',
  },
  {
    id: 'backend-infrastructure',
    title: 'Backend and Infrastructure Engineering',
    shortTitle: 'BACKEND & INFRASTRUCTURE',
    description:
      'Resilient APIs, relational data models, security boundaries, and dependable deployment pipelines.',
  },
  {
    id: 'research-innovation',
    title: 'Research and Innovation',
    shortTitle: 'RESEARCH & INNOVATION',
    description:
      'Continuous exploration of emerging technologies, product prototypes, and practical engineering patterns.',
  },
];

export const TOREN_PRODUCTS: ProductItem[] = [
  {
    id: 'toren-core',
    name: 'TOREN CORE PLATFORM',
    badge: 'TC',
    tagline: 'Modular Foundation for Digital Products',
    description:
      'An internal modular product foundation built by TOREN to accelerate delivery of role-based platforms, auditability, and API-driven systems.',
    problemSolved:
      'Eliminates repetitive infrastructure setup so product teams can focus on core domain logic and user value.',
    features: [
      'Role-based access & session architecture',
      'Modular API & validation layer',
      'Structured operational logging',
    ],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'REST APIs'],
    status: 'Internal Foundation',
    href: '#contact',
    accent: 'brown',
  },
  {
    id: 'toren-flow',
    name: 'TOREN FLOW ENGINE',
    badge: 'TF',
    tagline: 'Structured Intake & Workflow Automation',
    description:
      'A lightweight intake routing and validation engine designed to capture structured product requirements, prevent spam, and persist records reliably.',
    problemSolved:
      'Replaces fragmented, unvalidated contact forms with deterministic, schema-validated intake pipelines.',
    features: [
      'Schema-validated payload processing',
      'Built-in honeypot spam protection',
      'Persistent structured record storage',
    ],
    technologies: ['TypeScript', 'Node.js', 'Validation Schemas', 'Webhooks'],
    status: 'Active Module',
    href: '#contact',
    accent: 'olive',
  },
];

export const TOREN_PROJECTS: ProjectItem[] = [
  {
    id: 'onbench-platform',
    title: 'OnBench Engineering Marketplace',
    category: 'Digital Platform',
    description:
      'Full-stack booking and availability platform connecting clients with vetted engineers, featuring role-based dashboards and structured state transitions.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Vitest'],
    href: '#contact',
  },
  {
    id: 'toren-digital-presence',
    title: 'TOREN Product & Inquiry System',
    category: 'Product Architecture',
    description:
      'High-contrast editorial product showcase paired with a validated, persistent inquiry API and modular content architecture.',
    technologies: ['Next.js', 'React', 'CSS Variables', 'Node.js'],
    href: '#contact',
  },
];

export const TOREN_APPROACH: ApproachStep[] = [
  {
    step: 'STEP 01',
    title: 'Research and Identify Problems',
    description:
      'We study real-world workflows and technical bottlenecks to uncover problems worth solving.',
  },
  {
    step: 'STEP 02',
    title: 'Conceptualize Product Ideas',
    description:
      'We shape focused product concepts with clear scope, user value, and measurable outcomes.',
  },
  {
    step: 'STEP 03',
    title: 'Design and Architect',
    description:
      'We design the user experience, API contracts, and data models for clarity and scale.',
  },
  {
    step: 'STEP 04',
    title: 'Engineer and Develop',
    description:
      'We build modular, type-safe software with clean abstractions and disciplined code quality.',
  },
  {
    step: 'STEP 05',
    title: 'Test and Refine',
    description:
      'We validate behavior through automated tests, edge-case checks, and real-world iteration.',
  },
  {
    step: 'STEP 06',
    title: 'Launch and Evolve',
    description:
      'We deploy to production reliably and continuously evolve the product based on real usage.',
  },
];
