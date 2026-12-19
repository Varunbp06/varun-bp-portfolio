import type { SkillGroup } from './types';

/**
 * Skill inventory. Categories reflect the shipped personal projects and
 * technologies the user has identified in their current software role.
 * No proficiency scores are invented anywhere on the site.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'Agentic AI & Generative AI',
    summary: 'Prompt design, LLM applications, retrieval pipelines and agent workflows',
    items: [
      'Prompt Engineering',
      'AI Agents',
      'Agentic AI',
      'Generative AI',
      'LLM Applications',
      'RAG',
      'LangChain',
      'LangGraph',
      'MCP',
      'Embeddings',
      'Vector Databases',
      'Hugging Face',
    ],
  },
  {
    category: 'Languages',
    summary: 'Programming languages used across projects and software development',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'ERPNext & Frappe',
    summary: 'Enterprise business applications and workflow-focused development',
    items: ['ERPNext', 'Frappe Framework', 'Workflow Automation'],
  },
  {
    category: 'WordPress & CMS',
    summary: 'Website content management and WordPress-based web workflows',
    items: ['WordPress', 'CMS', 'Website Management'],
  },
  {
    category: 'Frontend',
    summary: 'Interfaces for dashboards, chat products and websites',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    summary: 'Services, REST contracts and integration layers',
    items: ['Flask', 'FastAPI', 'REST APIs', 'API Integration', 'SQLAlchemy', 'JWT / RBAC'],
  },
  {
    category: 'Databases',
    summary: 'Relational data, application persistence and vector stores',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'Qdrant', 'Chroma / Milvus', 'Redis'],
  },
  {
    category: 'Machine Learning',
    summary: 'Model training, evaluation and explainability demonstrated in projects',
    items: [
      'PyTorch',
      'Scikit-learn',
      'XGBoost',
      'CatBoost',
      'Model Training & Evaluation',
      'Transfer Learning',
      'NLP',
      'SHAP',
      'Explainable AI',
    ],
  },
  {
    category: 'Tools & Infrastructure',
    summary: 'Development, testing and deployment workflow',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Linux', 'CI/CD', 'Cloud Deployment', 'Vercel CLI'],
  },
  {
    category: 'Fundamentals',
    summary: 'Computer-science foundations behind the stack',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
      'SDLC',
      'Agile',
    ],
  },
];
