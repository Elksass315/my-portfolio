import type { LucideIcon } from 'lucide-react';
import {
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  CreditCard,
  Database,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  TestTube2,
  Workflow
} from 'lucide-react';

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const navItems = [
  { id: 'about', labelKey: 'about' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'experience', labelKey: 'experience' },
  { id: 'projects', labelKey: 'projects' },
  { id: 'contact', labelKey: 'contact' }
] as const;

export const heroBadges = ['NestJS', 'TypeScript', 'PostgreSQL', 'Docker', 'Redis', 'AWS'];

export const typewriterKeys = ['backend', 'nestjs', 'microservices', 'performance'] as const;

export const profileLinks = {
  email: 'qsasomar@gmail.com',
  phone: '+20 103 306 9068',
  linkedin: 'https://linkedin.com/in/omar-elksass',
  linkedinLabel: 'linkedin.com/in/omar-elksass',
  github: 'https://github.com/Elksass315',
  githubLabel: 'github.com/Elksass315',
  cv: '/Omar_Elksass_CV.pdf'
} as const;

export const aboutFacts = [
  { key: 'location', icon: MapPin },
  { key: 'education', icon: BrainCircuit }
] as const;

export const stats = [
  { key: 'users', value: 40000, suffix: '+', labelKey: 'activeUsers' },
  { key: 'modules', value: 10, suffix: '+', labelKey: 'erpModules' },
  { key: 'speedup', value: 30, suffix: '%', labelKey: 'apiSpeedup' },
  { key: 'years', value: 2, suffix: '+', labelKey: 'yearsExp' }
] as const;

type SkillCategory = {
  key: string;
  icon: LucideIcon;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    key: 'backend',
    icon: Code2,
    skills: ['NestJS', 'Node.js', 'TypeScript', 'Express.js']
  },
  {
    key: 'databases',
    icon: Database,
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'TypeORM', 'Prisma', 'Firebase']
  },
  {
    key: 'architecture',
    icon: Boxes,
    skills: ['Microservices', 'Event-Driven (EDA)', 'DDD', 'SOLID', 'Clean Architecture', 'RBAC']
  },
  {
    key: 'realtime',
    icon: Workflow,
    skills: ['Socket.IO', 'BullMQ', 'WebSockets', 'Event Emitters']
  },
  {
    key: 'devops',
    icon: Cloud,
    skills: ['Docker', 'Nginx', 'AWS EC2', 'AWS S3', 'DigitalOcean', 'PM2', 'CI/CD', 'Jenkins']
  },
  {
    key: 'integrations',
    icon: CreditCard,
    skills: ['Stripe', 'Neoleap', 'Paylink', 'Swagger', 'OAuth2', 'JWT']
  },
  {
    key: 'quality',
    icon: TestTube2,
    skills: ['Jest', 'Supertest', 'Code Review', 'API Documentation']
  }
];

export const languageTools = [
  {
    name: 'JavaScript',
    href: 'https://www.javascript.com/',
    src: 'https://techstack-generator.vercel.app/js-icon.svg',
    size: 80
  },
  {
    name: 'TypeScript',
    href: 'https://www.typescriptlang.org/',
    src: 'https://techstack-generator.vercel.app/ts-icon.svg',
    size: 80
  },
  {
    name: 'Python',
    href: 'https://www.python.org/',
    src: 'https://techstack-generator.vercel.app/python-icon.svg',
    size: 60
  },
  {
    name: 'MySQL',
    href: 'https://www.mysql.com/',
    src: 'https://techstack-generator.vercel.app/mysql-icon.svg',
    size: 80
  },
  {
    name: 'Prettier',
    href: 'https://prettier.io/',
    src: 'https://techstack-generator.vercel.app/prettier-icon.svg',
    size: 60
  },
  {
    name: 'GitHub',
    href: 'https://github.com/',
    src: 'https://techstack-generator.vercel.app/github-icon.svg',
    size: 60
  },
  {
    name: 'REST API',
    href: 'https://restfulapi.net/',
    src: 'https://techstack-generator.vercel.app/restapi-icon.svg',
    size: 80
  },
  {
    name: 'GraphQL',
    href: 'https://graphql.org/',
    src: 'https://techstack-generator.vercel.app/graphql-icon.svg',
    size: 60
  },
  {
    name: 'Node.js',
    href: 'https://nodejs.org/en',
    src: 'https://skillicons.dev/icons?i=nodejs',
    size: 55
  },
  {
    name: 'Express.js',
    href: 'https://expressjs.com/',
    src: 'https://skillicons.dev/icons?i=express',
    size: 55
  },
  {
    name: 'MongoDB',
    href: 'https://www.mongodb.com/',
    src: 'https://skillicons.dev/icons?i=mongodb',
    size: 55
  },
  {
    name: 'VS Code',
    href: 'https://code.visualstudio.com/',
    src: 'https://skillicons.dev/icons?i=vscode',
    size: 55
  },
  {
    name: 'Postman',
    href: 'https://www.postman.com/',
    src: 'https://skillicons.dev/icons?i=postman',
    size: 55
  },
  {
    name: 'Git',
    href: 'https://git-scm.com/',
    src: 'https://skillicons.dev/icons?i=git',
    size: 55
  }
] as const;

export const experience = [
  {
    key: 'somion',
    tags: ['NestJS', 'Microservices', 'EDA', 'DDD', 'PostgreSQL', 'Redis']
  },
  {
    key: 'estqrar',
    tags: ['Socket.IO', 'Stripe', 'RBAC', 'Jest', 'NestJS']
  },
  {
    key: 'aiot',
    tags: ['Docker', 'AWS', 'Redis', 'BullMQ', 'TypeORM', 'Prisma']
  },
  {
    key: 'travel',
    tags: ['PostgreSQL', 'BullMQ', 'Jest', 'Supertest', 'Optimization']
  }
] as const;

export const projects = [
  {
    key: 'somion',
    stack: ['NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'Socket.IO'],
    tone: 'from-blue-500 via-cyan-400 to-emerald-400'
  },
  {
    key: 'estqrar',
    stack: ['NestJS', 'Socket.IO', 'Stripe', 'Neoleap', 'PostgreSQL', 'Redis'],
    tone: 'from-indigo-500 via-blue-500 to-sky-400'
  },
  {
    key: 'poultry',
    stack: ['NestJS', 'Django', 'PostgreSQL', 'ML Inference', 'WebSocket'],
    tone: 'from-emerald-400 via-blue-500 to-indigo-500'
  }
] as const;

export const contactCards = [
  { key: 'email', icon: Mail, value: profileLinks.email, href: `mailto:${profileLinks.email}` },
  { key: 'phone', icon: Phone, value: profileLinks.phone, href: `tel:+201033069068` },
  {
    key: 'linkedin',
    icon: BriefcaseBusiness,
    value: profileLinks.linkedinLabel,
    href: profileLinks.linkedin
  },
  { key: 'github', icon: Code2, value: profileLinks.githubLabel, href: profileLinks.github }
] as const;

export const socialLinks = [
  { key: 'github', icon: Code2, href: profileLinks.github },
  { key: 'linkedin', icon: BriefcaseBusiness, href: profileLinks.linkedin }
] as const;

export const sectionIcons = {
  online: ShieldCheck,
  work: BriefcaseBusiness,
  message: MessageSquare
} as const;
