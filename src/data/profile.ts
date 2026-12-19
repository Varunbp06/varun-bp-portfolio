import { credentialCounts } from './certifications';
import type { Language, NavItem, Profile, SocialLink, Stat } from './types';

/**
 * Identity + contact facts. Traceable to the resume
 * (`public/Varun BP Engg Resume.pdf`) and to Varun's own accounts.
 */
export const profile: Profile = {
  name: 'Varun B P',
  title: 'Software Engineer at CRE Spacez | ERPNext & Frappe | AI & Data Science',
  roles: [
    'Software Engineer',
    'ERPNext & Frappe',
    'Python Developer',
    'Full Stack Developer',
    'AI & Agentic AI',
    'Prompt Engineering',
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
    'Software Engineer at CRE Spacez, working with ERPNext and Frappe. I hold a B.E. in Artificial Intelligence & Data Science from VTU and have hands-on project experience building full-stack web applications, REST APIs and AI-powered platforms. I work with Python, JavaScript, SQL and React.js, with an interest in workflow automation and practical AI systems.',
  summaryDeep:
    'Across personal projects, I have explored retrieval-augmented generation, LLM integrations and AI agents with FastAPI, PostgreSQL, React and Next.js. I care about clear architecture, maintainable code and explaining the trade-offs behind what I build — and I use projects like Aurevia Health AI, NexaMind AI and Aurelia AI to keep learning by shipping.',
  quote: 'Building practical software that is clear, reliable, and useful.',
  company: 'CRE Spacez',
  statusLine: 'Software Engineer at CRE Spacez',
  focus: 'ERPNext & Frappe · AI Agents',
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
