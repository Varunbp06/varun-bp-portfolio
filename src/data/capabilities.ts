import type { Capability } from './types';

/**
 * Capabilities — current role technologies plus engineering work demonstrated
 * in the three featured independent projects. No proficiency scores or
 * unsupported production claims.
 */
export const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Prompt Engineering & Agentic AI',
    description:
      'Structured prompt design and hands-on exploration of AI agents, tool use and multi-agent workflows through independent AI projects.',
    tags: ['Prompt Engineering', 'AI Agents', 'Agentic AI', 'LLMs', 'LangGraph', 'MCP'],
  },
  {
    number: '02',
    title: 'ERPNext & Frappe Development',
    description:
      'Software engineering work with ERPNext and the Frappe Framework, focused on business applications, practical customization and workflow needs.',
    tags: ['ERPNext', 'Frappe Framework', 'Python', 'JavaScript', 'SQL'],
  },
  {
    number: '03',
    title: 'WordPress & Website Workflows',
    description:
      'WordPress and content-management-system experience for website-related work, alongside modern frontend development.',
    tags: ['WordPress', 'CMS', 'HTML', 'CSS', 'Website Management'],
  },
  {
    number: '04',
    title: 'Generative AI & RAG Applications',
    description:
      'Independent full-stack AI projects covering document and website ingestion, retrieval pipelines, streaming chat, knowledge bases and evaluation.',
    tags: ['RAG', 'LLM Applications', 'Vector Search', 'Evaluation'],
  },
  {
    number: '05',
    title: 'Full Stack Web Development',
    description:
      'End-to-end applications built across React and Next.js interfaces with Python backends, REST APIs and relational data stores.',
    tags: ['React', 'Next.js', 'Tailwind', 'Flask', 'FastAPI', 'SQL'],
  },
  {
    number: '06',
    title: 'API & Backend Engineering',
    description:
      'REST APIs with consistent JSON contracts, authentication, role-based access, input validation and secure integration patterns.',
    tags: ['REST', 'SQLAlchemy', 'JWT', 'RBAC', 'API Integration'],
  },
  {
    number: '07',
    title: 'Machine Learning & Explainability',
    description:
      'Model training, evaluation and explanation across classical machine-learning and deep-learning project work.',
    tags: ['PyTorch', 'XGBoost', 'CatBoost', 'SHAP', 'Model Evaluation'],
  },
  {
    number: '08',
    title: 'Data & Knowledge Systems',
    description:
      'Relational data modelling, vector retrieval and healthcare interoperability concepts used in independent projects.',
    tags: ['MySQL', 'PostgreSQL', 'Qdrant', 'FHIR R4', 'OMOP CDM'],
  },
  {
    number: '09',
    title: 'Deployment & DevOps',
    description:
      'Project deployment, environment configuration, preview workflows and containerized backend development.',
    tags: ['Vercel', 'Docker', 'CI/CD', 'Environment Configuration'],
  },
];
