export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  year?: number;
  role?: string;
  stack: string[];
  hue: number; // drives the generated preview art (used when there is no cover)
  // Screenshot in /public, e.g. '/projects/talentforge.jpg'
  cover?: string;
  // Which part of the cover stays visible when cropped (CSS object-position), default '25% 50%'
  coverPosition?: string;
  featured?: boolean;
  links: { live?: string; code?: string };
  note?: string;
  // "What I built" - your own contributions
  contributions?: string[];
  features?: string[];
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
    role: 'Associate Software Engineer · ByteCorp',
    stack: ['React', 'TypeScript', 'Vite'],
    hue: 210,
    cover: '/projects/talentforge.jpg',
    featured: true,
    links: { live: 'https://talentforge.com.sa/' },
    contributions: [
      'Implemented the subscription and course modules',
      'Shipped features for multiple user roles under tight deadlines and clean-architecture requirements',
      'Resolved QA issues and kept features maintainable',
      'Currently building interruption detection and a support-ticket flow',
    ],
    features: [
      "Personalised career tracks built from each user's profile, strengths and goals",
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
    role: 'Associate Software Engineer · ByteCorp',
    stack: ['Next.js', 'React', 'Payload CMS'],
    hue: 196,
    cover: '/projects/nxtstim.webp',
    coverPosition: '0% 50%',
    featured: true,
    links: { live: 'https://nxtstim.com/' },
    contributions: [
      'Integrated Payload CMS into the marketing website, so the team can manage content independently and routine updates no longer need a developer',
    ],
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
    summary: 'Project management and client delivery platform for teams and AI agents.',
    description:
      'BTCMS (ByteCorp Management System) brings client emails, requirements, tickets and QA into one unified workspace, so teams and agents can plan, build and ship in step. Work is organised into workspaces and projects with tickets, backlogs, boards, sprints, milestones, testing and reports.',
    category: 'Internal Tool',
    role: 'Associate Software Engineer · ByteCorp',
    stack: ['React', 'Vite'],
    hue: 224,
    cover: '/projects/btcms.jpg',
    coverPosition: '50% 0%',
    featured: true,
    links: { live: 'https://btcms.bytecorp.io/' },
    note: 'Internal tool - sign-in required.',
    contributions: [
      'Integrated a meeting bot for Zoom, Google Meet and Microsoft Teams that transcribes meetings and publishes minute sheets on the portal',
    ],
    features: [
      'Workspaces and projects with dashboards and overviews',
      'Tickets, planning and testing workflows',
      'Knowledge base, docs and calendar',
      'Time tracking and reports',
    ],
  },
  {
    slug: 'aec-fleet-management',
    title: 'AEC Fleet Management',
    summary: 'Fleet-management web app with multi-stop route planning.',
    description:
      'A React and TypeScript application for managing a vehicle fleet, including planning routes with multiple stops on top of geolocation data and REST APIs.',
    category: 'Web App',
    role: 'Associate Software Engineer · ByteCorp',
    stack: ['React', 'TypeScript', 'REST APIs', 'Geolocation'],
    hue: 205,
    links: {},
    note: 'Client project - not publicly available.',
    contributions: [
      'Delivered seven features and bug fixes supporting QA and client satisfaction',
      'Integrated geolocation for creating routes with multiple stops',
      'Connected REST APIs to power core application functionality',
    ],
  },
  {
    slug: 'sagility-bill-retrieval',
    title: 'Sagility Bill Retrieval',
    summary: 'AI-powered web-scraping and bill-retrieval platform.',
    description:
      'A proof of concept for automatically finding, extracting and storing bills using AI-driven browser automation. The proof of concept led to a product partnership and is now in further development.',
    category: 'AI Platform',
    role: 'Associate Software Engineer · ByteCorp',
    stack: ['React', 'FastAPI', 'Python', 'Browser Use', 'Azure Storage'],
    hue: 188,
    links: {},
    note: 'Client project - not publicly available.',
    contributions: [
      'Built the React + FastAPI proof of concept that led to a product partnership',
      'Integrating Browser Use to automate data extraction across the end-to-end retrieval workflow',
      'Storing and retrieving downloaded bills with Azure Storage',
      'Building REST APIs in FastAPI following clean-architecture principles',
    ],
  },
  {
    slug: 'ai-content-generation',
    title: 'AI Content Generation Platform',
    summary: 'Full-stack platform for creators to generate images, captions and social-media scripts.',
    description:
      'A personal full-stack project that lets content creators generate images, captions and social-media scripts from one place, using multiple open-source generative AI models.',
    category: 'Personal',
    role: 'Personal project',
    stack: ['Next.js', 'Open-source AI models'],
    hue: 230,
    links: {},
    contributions: [
      'Designed and built the full stack, from UI to model integrations',
      'Integrated multiple open-source models for images, captions and scripts',
    ],
  },
  {
    slug: 'ai-video-generation',
    title: 'AI Video Generation Platform',
    summary: 'AI-powered video-generation workflows built on Next.js and Remotion.',
    description:
      'A personal full-stack project for generating videos with AI: voiceover, media generation, script assistance and transcription combined into programmatic video rendering.',
    category: 'Personal',
    role: 'Personal project',
    stack: ['Next.js', 'Remotion', 'PostgreSQL', 'Supabase', 'Drizzle ORM', 'Clerk', 'shadcn/ui'],
    hue: 215,
    links: {},
    contributions: [
      'Integrated ElevenLabs, Replicate, Gemini and AssemblyAI APIs into video-generation workflows',
      'Rendered videos programmatically with Remotion',
      'Built auth with Clerk and data access with Drizzle ORM on PostgreSQL / Supabase',
      'Built the UI with shadcn/ui',
    ],
  },
];
