import { credentialCounts } from './certifications';
import type { Language, NavItem, Profile, SocialLink, Stat } from './types';

/**
 * Identity + contact facts. Traceable to the resume
 * (`public/Varun BP Engg Resume.pdf`) and to Varun's own accounts.
 */
export const profile: Profile = {
  name: 'Varun B P',
  title: 'Software Engineer at CRE Spacez | Agentic AI & Prompt Engineering | ERPNext, Frappe & WordPress',
  roles: [
    'Software Engineer',
    'Agentic AI & AI Agents',
    'Prompt Engineering',
    'Generative AI & RAG',
    'ERPNext & Frappe',
    'WordPress & Web Development',
    'Python Developer',
    'Full Stack Developer',
  ],
  phone: '+91-9902354121',
  email: 'varunbpvarunbp@gmail.com',
  // wa.me deep link derived from the verified phone number above.
  whatsapp: 'https://wa.me/919902354121',
  location: 'Bengaluru, Karnataka, India',
  linkedin: 'https://linkedin.com/in/varunbp09',
  linkedinHandle: 'linkedin.com/in/varunbp09',
  github: 'https://github.com/Varunbp06',
  githubHandle: 'github.com/Varunbp06',
  photo: '/varun-bp.jpg',
  resume: '/Varun_B_P_Fresher_Resume.pdf',
  resumeFileName: 'Varun_B_P_Fresher_Resume.pdf',
  summary:
    'Software Engineer at CRE Spacez, working across business application and web workflows involving ERPNext, Frappe and WordPress. I hold a B.E. in Artificial Intelligence & Data Science from VTU and build full-stack applications and AI-powered projects using Python, JavaScript, SQL, React and modern backend tools. My primary technical focus is Agentic AI, AI agents and prompt engineering.',
  summaryDeep:
    'My independent projects explore practical LLM applications, retrieval-augmented generation, prompt design, tool-using agents and multi-agent workflows. I have built projects including NexaMind AI, Aurelia AI and Aurevia Health AI, using technologies such as FastAPI, LangGraph, vector databases, React and Next.js. I value clear architecture, careful evaluation, maintainable code and honest documentation.',
  quote: 'Building practical software and useful AI systems, one thoughtful iteration at a time.',
  company: 'CRE Spacez',
  statusLine: 'Software Engineer at CRE Spacez',
  focus: 'Agentic AI · Prompt Engineering · Software Engineering',
};

/** Primary section flow. Order here drives the navbar, palette and page. */
export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: profile.github,
    handle: profile.githubHandle,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    handle: profile.linkedinHandle,
    icon: 'linkedin',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    handle: profile.email,
    icon: 'mail',
  },
  {
    label: 'WhatsApp',
    href: profile.whatsapp,
    handle: profile.phone,
    icon: 'whatsapp',
  },
];

export const stats: Stat[] = [
  {
    value: '3',
    label: 'Featured AI Projects',
    description: 'Live full-stack demos with source code on GitHub',
  },
  {
    // Count only credentials that are earned or marked completed.
    value: String(credentialCounts.earned + credentialCounts.completed),
    label: 'Certificates & Courses',
    description: 'Completed credentials and courses only',
  },
  {
    value: '4',
    label: 'Languages Spoken',
    description: 'English, Hindi, Kannada and Telugu',
  },
];

export const languages: Language[] = [
  { name: 'English', level: 'Full Professional' },
  { name: 'Kannada', level: 'Native' },
  { name: 'Hindi', level: 'Professional' },
  { name: 'Telugu', level: 'Professional' },
];

/** Fact chips shown in the hero — each traceable to the resume/source data. */
export const heroFacts: string[] = [
  'B.E. AI & Data Science · VTU',
  'Bengaluru, India',
  'Software Engineer at CRE Spacez',
];
