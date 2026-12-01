// Edit this file (and the others in src/data) to update the portfolio.
// Sections whose data is empty are hidden automatically.
export const profile = {
  name: 'Ghazan Ahmed Subzwari',
  firstName: 'Ghazan',
  shortName: 'Ghazan Subzwari', // used in the navbar on small screens
  initials: 'GS',
  photo: '/profile.jpg', // file in /public; set to '' to fall back to initials
  role: 'Associate Software Engineer',
  location: 'Karachi, Pakistan',
  // Leave empty to hide email everywhere. When set, the contact form opens the visitor's mail app.
  email: 'gsubzwari@gmail.com',
  // true shows the green "Available for new opportunities" badge
  available: false,
  tagline: 'Full stack software engineer building complete web products, from backend to UI.',
  rotating: ['full stack web apps', 'scalable backends', 'clean user interfaces', 'end-to-end products'],
  summary:
    'Associate Software Engineer with 2 years of experience, specialising in full stack software engineering - from APIs and data to responsive, polished user interfaces.',
  socials: [{ label: 'GitHub', href: 'https://github.com/GhazanSubz' }],
  stats: [
    { value: 2, suffix: '+', label: 'Years of experience' },
    { value: 3, suffix: '', label: 'Live products' },
  ],
};

export type SkillGroup = { title: string; items: string[] };

// Shown in the "Skills & expertise" section on the About page (hidden when empty).
export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['TypeScript', 'Python'] },
  { title: 'Frontend', items: ['React', 'Next.js'] },
  { title: 'Backend', items: ['NestJS', 'Django'] },
  { title: 'AI', items: ['Claude'] },
];

// Shown as a scrolling strip on the home page once it has 6 or more entries.
export const techStack: string[] = ['TypeScript', 'Python', 'React', 'Next.js', 'NestJS', 'Django', 'Vite', 'Claude'];
