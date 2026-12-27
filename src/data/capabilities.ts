import type { Capability, CapabilityDoor } from './types';

/**
 * Capabilities — current role focus plus the engineering work demonstrated
 * in the three featured projects. No proficiency scores or production claims.
 */
export const capabilities: Capability[] = [
  {
    number: '01',
    title: 'ERPNext & Frappe Development',
    description:
      'ERP development work with ERPNext and Frappe at CRE Spacez India, focused on practical business applications and workflows.',
    tags: ['ERPNext', 'Frappe Framework', 'Python', 'JavaScript', 'SQL'],
  },
  {
    number: '02',
    title: 'WordPress & Web Management',
    description:
      'WordPress website work and day-to-day web management at CRE Spacez India — website development, content updates and practical site maintenance.',
    tags: ['WordPress', 'Web Management', 'Content Updates', 'Site Maintenance', 'HTML', 'CSS'],
  },
  {
    number: '03',
    title: 'Full Stack Web Development',
    description:
      'Complete applications built across React/Next.js frontends and Python backends — from normalized database schema through to the interface.',
    tags: ['React', 'Next.js', 'Tailwind', 'Flask', 'FastAPI'],
  },
  {
    number: '04',
    title: 'API & Backend Engineering',
    description:
      'REST APIs with consistent JSON contracts and HTTP semantics, authentication, RBAC, input sanitisation and SSRF-hardened integration layers.',
    tags: ['REST', 'SQLAlchemy', 'JWT', 'RBAC', 'SSRF protection'],
  },
  {
    number: '05',
    title: 'Agentic AI & Prompt Engineering',
    description:
      'Personal project and self-learning work exploring AI agents, prompt design, generative AI and LLM applications for practical workflows.',
    tags: ['Agentic AI', 'Prompt Engineering', 'Generative AI', 'LLM apps', 'AI Agents'],
  },
  {
    number: '06',
    title: 'Agentic RAG Systems',
    description:
      'Ingestion, chunking and indexing pipelines wired to multi-agent workflows with tool use — document, website and knowledge-base driven retrieval.',
    tags: ['LangGraph', 'MCP', 'Qdrant', 'Chroma/Milvus', 'Redis'],
  },
  {
    number: '07',
    title: 'Machine Learning & Explainability',
    description:
      'Model training, evaluation and explanation in PyTorch and gradient-boosted stacks, with SHAP-based explanations that make predictions auditable.',
    tags: ['PyTorch', 'XGBoost', 'CatBoost', 'SHAP', 'Model evaluation'],
  },
  {
    number: '08',
    title: 'Deployment & DevOps',
    description:
      'Deploying project applications with Vercel, configuring environment variables and preview deployments, and using Docker for backend services.',
    tags: ['Vercel', 'Docker', 'CI/CD', 'Environment config', 'Preview deployments'],
  },
];

/**
 * Five interactive "doors" that organise the eight capability records above.
 * Every capability number appears at least once; nothing is dropped.
 */
export const capabilityDoors: CapabilityDoor[] = [
  {
    id: 'erpnext-frappe',
    number: '01',
    title: 'ERPNext & Frappe',
    kicker: 'Business systems',
    capabilityNumbers: ['01'],
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    kicker: 'Interfaces that ship',
    capabilityNumbers: ['03', '08'],
  },
  {
    id: 'wordpress',
    number: '03',
    title: 'WordPress & Web Management',
    kicker: 'Always-on web presence',
    capabilityNumbers: ['02'],
  },
  {
    id: 'python-backend',
    number: '04',
    title: 'Python & Backend',
    kicker: 'APIs, RAG & ML',
    capabilityNumbers: ['04', '06', '07'],
  },
  {
    id: 'ai-agents',
    number: '05',
    title: 'AI Agents & Automation',
    kicker: 'Agentic workflows',
    capabilityNumbers: ['05', '06'],
  },
];
