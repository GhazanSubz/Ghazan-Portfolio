// Sections whose arrays are empty are hidden automatically.

export type Job = {
  company?: string;
  role: string;
  period: string;
  location: string;
  points?: string[];
  // Optional per-project breakdown, shown as sub-sections under the role
  highlights?: { project: string; slug?: string; points: string[] }[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: 'ByteCorp Technologies',
    role: 'Associate Software Engineer',
    period: 'Jul 2025 - Present',
    location: 'Karachi, Pakistan · On-site',
    highlights: [
      {
        project: 'TalentForge - Learning platform',
        slug: 'talentforge',
        points: [
          'Implemented subscription and course modules in a React and TypeScript learning platform, resolved QA issues and built maintainable features.',
          'Shipped features for multiple user roles under tight deadlines and clean-architecture requirements.',
          'Currently adding interruption detection and a support-ticket flow.',
        ],
      },
      {
        project: 'NXTSTIM - Healthcare',
        slug: 'nxtstim',
        points: [
          'Integrated Payload CMS into the marketing website so the team can manage content independently.',
        ],
      },
      {
        project: 'AEC Fleet Management',
        slug: 'aec-fleet-management',
        points: [
          'Delivered seven features and bug fixes in a React and TypeScript fleet-management app.',
          'Integrated geolocation for multi-stop route creation and connected REST APIs.',
        ],
      },
      {
        project: 'BTCMS - ByteCorp Management System',
        slug: 'btcms',
        points: [
          'Integrated a meeting bot for Zoom, Google Meet and Microsoft Teams that transcribes discussions and publishes minute sheets on the portal.',
        ],
      },
      {
        project: 'Sagility - AI bill retrieval platform',
        slug: 'sagility-bill-retrieval',
        points: [
          'Built a React + FastAPI proof of concept for AI-powered web scraping and bill retrieval that led to a product partnership.',
          'Integrating Browser Use to automate data extraction, with Azure Storage for bills and clean-architecture REST APIs.',
        ],
      },
    ],
    stack: ['React', 'TypeScript', 'Next.js', 'FastAPI', 'Payload CMS', 'Azure Storage'],
  },
  {
    company: 'IT Solera (Pvt.) Limited',
    role: 'Trainee Full-Stack Developer',
    period: 'Nov 2024 - Feb 2025',
    location: 'Remote',
    points: ['Built user-friendly frontend interfaces integrated with backend AI models, collaborating with fellow trainees.'],
    stack: ['React', 'Python', 'AI models'],
  },
  {
    company: 'Pronet (Pvt.) Limited',
    role: 'IT Support Intern',
    period: 'Aug 2024 - Oct 2024',
    location: 'Karachi, Pakistan · On-site',
    points: [
      'Troubleshot software issues and helped resolve support tickets raised by client banks.',
      "Learned the system architecture behind major banks' Voice over IP (VoIP) environments.",
    ],
    stack: ['VoIP', 'Linux', 'Support'],
  },
];

export const education: { title: string; place: string; period: string }[] = [
  {
    title: 'Bachelor of Software Engineering',
    place: 'National University of Sciences and Technology (NUST), Islamabad',
    period: '2025',
  },
  { title: 'A Levels', place: 'Cedar College, Karachi', period: '2021' },
];

export const testimonials: { quote: string; name: string; title: string }[] = [];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  minutes: number;
  tags: string[];
  body: { type: 'p' | 'h2' | 'code' | 'quote'; text: string }[];
};

// Add posts here to bring back the Blog page, nav link and "Latest articles" section.
export const posts: Post[] = [];
