export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  year?: number;
  role?: string;
  stack: string[];
  hue: number; // drives the generated preview art
  featured?: boolean;
  links: { live?: string; code?: string };
  note?: string;
  features: string[];
  // Optional case-study fields: each block only renders when filled in.
  metrics?: { label: string; value: string }[];
  challenge?: string;
  decision?: string;
  tradeoff?: string;
  outcome?: string;
};

export const projects: Project[] = [
  {
    slug: 'talentforge',
    title: 'TalentForge',
    summary: 'Career-development platform that builds a personalised learning journey around each user.',
    description:
      'TalentForge helps people grow their careers with a path shaped by their strengths and goals. It looks at who a user is, what they have done and where they want to go, then builds a personalised track of training, hands-on simulation and support into a real role.',
    category: 'Web App',
    stack: ['React', 'Vite'],
    hue: 210,
    featured: true,
    links: { live: 'https://talentforge.com.sa/' },
    features: [
      'Personalised career tracks built from each user\'s profile, strengths and goals',
      'Competency training: curated courses in soft skills, communication and technical topics',
      'Immersive simulations with real projects and deadlines',
      'Early-access waitlist sign-up',
    ],
  },
  {
    slug: 'nxtstim',
    title: 'NXTSTIM',
    summary: 'Website for EcoAI, an AI-powered neuromodulation device for drug-free pain relief.',
    description:
      'NXTSTIM presents EcoAI, a non-invasive neuromodulation device for drug-free pain relief, together with its Remote Therapeutic Monitoring programme and companion patient app. The site serves both patients with chronic pain and the physicians and clinics who prescribe it.',
    category: 'Website',
    stack: ['Next.js', 'React'],
    hue: 196,
    featured: true,
    links: { live: 'https://nxtstim.com/' },
    features: [
      'Product ecosystem pages for the EcoAI device and NXTSTIM Track app',
      'Step-by-step patient journey from prescription to remote monitoring',
      'Clinical evidence section and physician testimonials',
      'Clinic locator, demo requests and an online shop',
    ],
  },
  {
    slug: 'btcms',
    title: 'BTCMS',
    summary: 'Internal project-management platform for planning, tracking and delivering work.',
    description:
      'BTCMS is an internal platform for running software projects end to end. Teams organise work into workspaces and projects, then plan, test, document and report on it in one place.',
    category: 'Internal Tool',
    stack: ['React', 'Vite'],
    hue: 224,
    featured: true,
    links: { live: 'https://btcms.bytecorp.io/' },
    note: 'Internal tool - sign-in required.',
    features: [
      'Workspaces and projects with dashboards and overviews',
      'Tickets, planning and testing workflows',
      'Knowledge base, docs and calendar',
      'Time tracking and reports',
    ],
  },
];
