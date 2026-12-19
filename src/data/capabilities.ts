import type { Capability } from './types';

/**
 * Capabilities — current role focus plus the engineering work demonstrated
 * in the three featured projects. No proficiency scores or production claims.
 */
export const capabilities: Capability[] = [
  {
    number: '01',
    title: 'ERPNext & Frappe Development',
    description:
      'Business application work with ERPNext and Frappe, focused on practical workflows and maintainable customization.',
    tags: ['ERPNext', 'Frappe Framework', 'Python', 'JavaScript', 'SQL'],
  },
  {
    number: '02',
    title: 'AI Application Development',
    description:
      'End-to-end AI project work: retrieval pipelines, streaming chat interfaces, evaluation surfaces and the guardrails that keep them usable.',
    tags: ['RAG', 'LLM apps', 'Vector search', 'Evaluation'],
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
    title: 'Agentic RAG Systems',
    description:
      'Ingestion, chunking and indexing pipelines wired to multi-agent workflows with tool use — document, website and knowledge-base driven retrieval.',
    tags: ['LangGraph', 'MCP', 'Qdrant', 'Chroma/Milvus', 'Redis'],
  },
  {
    number: '05',
    title: 'API & Backend Engineering',
    description:
      'REST APIs with consistent JSON contracts and HTTP semantics, authentication, RBAC, input sanitisation and SSRF-hardened integration layers.',
    tags: ['REST', 'SQLAlchemy', 'JWT', 'RBAC', 'SSRF protection'],
  },
  {
    number: '06',
    title: 'Machine Learning & Explainability',
    description:
      'Model training, evaluation and explanation in PyTorch and gradient-boosted stacks, with SHAP-based explanations that make predictions auditable.',
    tags: ['PyTorch', 'XGBoost', 'CatBoost', 'SHAP', 'Model evaluation'],
  },
  {
    number: '07',
    title: 'Data & Knowledge Systems',
    description:
      'Normalized relational schemas, aggregation pushed to the server, and healthcare data standards (FHIR R4, OMOP CDM) where interoperability matters.',
    tags: ['MySQL', 'PostgreSQL', 'FHIR R4', 'OMOP CDM'],
  },
  {
    number: '08',
    title: 'Deployment & DevOps',
    description:
      'Deploying project applications with Vercel, configuring environment variables and preview deployments, and using Docker for backend services.',
    tags: ['Vercel', 'Docker', 'CI/CD', 'Environment config', 'Preview deployments'],
  },
];
