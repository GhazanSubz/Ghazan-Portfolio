// Sections whose arrays are empty are hidden automatically.

export type Job = {
  company?: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: 'Bytecorp Technologies',
    role: 'Associate Software Engineer',
    period: 'Present',
    location: 'Karachi, Pakistan',
    points: [
      'Full stack software engineer with 2 years of experience.',
      'Worked on production products including TalentForge, NXTSTIM and BTCMS.',
    ],
    stack: ['TypeScript', 'Python', 'React', 'Next.js', 'NestJS', 'Django'],
  },
];

export const education: { title: string; place: string; period: string }[] = [];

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
